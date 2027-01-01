import { normalizeModelEndpoint } from '../recall';
import type { ModelRequest, ModelServiceKind } from '../recall/contracts';
import type { RecallCredentialsStore } from './recall-credentials';

const MAX_ERROR_MESSAGE_LENGTH = 240;
const MAX_ERROR_BODY_CHARS = 512;

export type RecallTransportErrorCode =
  | `http-${number}`
  | 'network-error'
  | 'timeout'
  | 'aborted'
  | 'proxy-blocked'
  | 'invalid-endpoint'
  | 'missing-credential'
  | 'invalid-response';

export class RecallTransportError extends Error {
  readonly status?: number;
  readonly code: RecallTransportErrorCode | string;

  constructor(message: string, status?: number, code?: RecallTransportErrorCode | string) {
    super(message);
    this.name = 'RecallTransportError';
    this.status = status;
    this.code =
      code ??
      (typeof status === 'number' && Number.isInteger(status) && status > 0
        ? `http-${status}`
        : 'network-error');
  }
}

export function sanitizeSecretText(
  raw: string,
  secrets: readonly (string | null | undefined)[] = [],
): string {
  let out = String(raw ?? '');

  for (const secret of secrets) {
    const trimmed = typeof secret === 'string' ? secret.trim() : '';
    if (trimmed.length >= 4) {
      out = out.split(trimmed).join('[REDACTED]');
    }
  }

  out = out
    .replace(/authorization\s*:\s*[^\r\n,;]+/gi, 'Authorization: [REDACTED]')
    .replace(/\bbearer\s+[A-Za-z0-9._~+/=-]+/gi, 'Bearer [REDACTED]')
    .replace(/\b(api[_-]?key|token|secret)\s*[:=]\s*["']?[^\s"'&,;]+["']?/gi, '$1=[REDACTED]')
    .replace(/\bsk-[A-Za-z0-9_-]{6,}\b/g, 'sk-[REDACTED]')
    .replace(/(https?:\/\/)([^/\s@]+)@/gi, '$1[REDACTED]@')
    .replace(/[\r\n\t]+/g, ' ')
    .replace(/\s{2,}/g, ' ')
    .trim();

  if (out.length > MAX_ERROR_MESSAGE_LENGTH) {
    out = `${out.slice(0, MAX_ERROR_MESSAGE_LENGTH - 1)}…`;
  }
  return out;
}

function isTimeoutIndicator(value: unknown): boolean {
  if (!value) return false;
  if (typeof value === 'string') {
    return /timed?\s*out|timeout/i.test(value);
  }
  if (typeof value === 'object') {
    const obj = value as { name?: unknown; code?: unknown; message?: unknown };
    if (obj.name === 'TimeoutError' || obj.code === 'timeout') return true;
    if (typeof obj.message === 'string' && /timed?\s*out|timeout/i.test(obj.message)) return true;
  }
  return false;
}

function createAbortError(
  message = 'Request aborted',
  code: 'aborted' | 'timeout' = 'aborted',
): Error & { code: 'aborted' | 'timeout' } {
  const err = new Error(message) as Error & { code: 'aborted' | 'timeout' };
  err.name = 'AbortError';
  err.code = code;
  return err;
}

function isAbortLikeError(err: unknown, signal?: AbortSignal): boolean {
  if (signal?.aborted) return true;
  if (!err || typeof err !== 'object') return false;
  return (err as { name?: unknown }).name === 'AbortError';
}

function isLoopbackHost(hostname: string): boolean {
  const normalized = hostname.trim().toLowerCase();
  return (
    normalized === 'localhost' ||
    normalized === '127.0.0.1' ||
    normalized === '[::1]' ||
    normalized === '::1'
  );
}

function isProxyBlockedResponse(
  response: Response,
  bodySample: string,
  useProxy: boolean,
): boolean {
  if (!useProxy || response.status !== 403) return false;
  const proxyHeader = response.headers?.get?.('x-proxy-error') ?? '';
  if (proxyHeader) return true;
  const combined = `${response.statusText || ''} ${bodySample}`;
  return /proxy|not\s+allowed|forbidden\s+host|allowlist|whitelist|blocked\s+(?:host|url|target|by\s+proxy)|ssrf|private\s+(?:ip|network|address)|loopback/i.test(
    combined,
  );
}

export function buildModelFetchUrl(resolvedUrl: string, useProxy: boolean): string {
  if (useProxy) {
    return `/proxy/${encodeURIComponent(resolvedUrl)}`;
  }
  return resolvedUrl;
}

function validateHttpUrl(urlStr: string): URL {
  const trimmed = urlStr.trim();
  if (!trimmed) {
    throw new RecallTransportError('Model endpoint is not configured', undefined, 'invalid-endpoint');
  }
  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    throw new RecallTransportError('Model endpoint URL is invalid', undefined, 'invalid-endpoint');
  }
  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    throw new RecallTransportError(
      'Model endpoint must use http or https',
      undefined,
      'invalid-endpoint',
    );
  }
  return parsed;
}

export interface RecallTransportOptions {
  credentials: RecallCredentialsStore;
  fetchImpl?: typeof fetch;
}

export function createRecallTransport(options: RecallTransportOptions) {
  const { credentials } = options;

  async function requestModel(
    service: ModelServiceKind,
    request: ModelRequest,
    signal: AbortSignal,
  ): Promise<unknown> {
    if (signal.aborted) {
      const timedOut = isTimeoutIndicator(signal.reason);
      throw createAbortError(
        timedOut ? 'Request timed out' : 'Request aborted',
        timedOut ? 'timeout' : 'aborted',
      );
    }

    const normalizedEndpoint = normalizeModelEndpoint(request.endpoint, service);
    const parsedUrl = validateHttpUrl(normalizedEndpoint);
    const resolvedUrl = parsedUrl.toString();
    const fetchUrl = buildModelFetchUrl(resolvedUrl, request.useProxy);

    const ephemeralKey = typeof request.ephemeralApiKey === 'string' ? request.ephemeralApiKey.trim() : '';
    const storedKey = ephemeralKey ? null : await credentials.getApiKey(service);
    const apiKey = ephemeralKey || storedKey || '';
    const secrets = [apiKey, ephemeralKey, storedKey];

    if (!apiKey && !isLoopbackHost(parsedUrl.hostname)) {
      throw new RecallTransportError(
        'Model API key is not configured',
        undefined,
        'missing-credential',
      );
    }

    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };
    if (apiKey) {
      headers.Authorization = `Bearer ${apiKey}`;
    }

    const fetchFn = options.fetchImpl ?? globalThis.fetch;
    if (typeof fetchFn !== 'function') {
      throw new RecallTransportError('Fetch API is unavailable', undefined, 'network-error');
    }

    let response: Response;
    try {
      response = await fetchFn(fetchUrl, {
        method: 'POST',
        headers,
        body: JSON.stringify(request.body),
        credentials: 'omit',
        signal,
      });
    } catch (err) {
      if (isAbortLikeError(err, signal)) {
        const timedOut = isTimeoutIndicator(signal.reason) || isTimeoutIndicator(err);
        throw createAbortError(
          timedOut ? 'Request timed out' : 'Request aborted',
          timedOut ? 'timeout' : 'aborted',
        );
      }
      if (isTimeoutIndicator(err)) {
        throw new RecallTransportError('Request timed out', undefined, 'timeout');
      }
      const rawMsg = err instanceof Error ? err.message : String(err ?? 'Network error');
      const safeMsg = sanitizeSecretText(rawMsg, secrets) || 'Network request failed';
      throw new RecallTransportError(safeMsg, undefined, 'network-error');
    }

    if (!response.ok) {
      let bodySample = '';
      if (request.useProxy && response.status === 403) {
        try {
          bodySample = (await response.text()).slice(0, MAX_ERROR_BODY_CHARS);
        } catch {
          bodySample = '';
        }
      }

      if (isProxyBlockedResponse(response, bodySample, request.useProxy)) {
        throw new RecallTransportError(
          'HTTP 403: Proxy blocked request',
          response.status,
          'proxy-blocked',
        );
      }

      const statusText = sanitizeSecretText(response.statusText || '', secrets);
      const summary = statusText || 'Request failed';
      throw new RecallTransportError(
        `HTTP ${response.status}: ${summary}`,
        response.status,
        `http-${response.status}`,
      );
    }

    try {
      return await response.json();
    } catch (err) {
      if (isAbortLikeError(err, signal)) {
        const timedOut = isTimeoutIndicator(signal.reason) || isTimeoutIndicator(err);
        throw createAbortError(
          timedOut ? 'Request timed out' : 'Request aborted',
          timedOut ? 'timeout' : 'aborted',
        );
      }
      throw new RecallTransportError(
        'Invalid JSON response from model endpoint',
        response.status,
        'invalid-response',
      );
    }
  }

  return {
    requestModel,
  };
}
