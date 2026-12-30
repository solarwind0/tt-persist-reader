import { normalizeModelEndpoint } from '../recall';
import type { ModelRequest, ModelServiceKind } from '../recall/contracts';
import type { RecallCredentialsStore } from './recall-credentials';

const MAX_ERROR_MESSAGE_LENGTH = 240;
const MAX_ERROR_BODY_CHARS = 512;

export class RecallTransportError extends Error {
  readonly status?: number;

  constructor(message: string, status?: number) {
    super(message);
    this.name = 'RecallTransportError';
    this.status = status;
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

function createAbortError(message = 'Request aborted'): Error {
  const err = new Error(message);
  err.name = 'AbortError';
  return err;
}

function isAbortLikeError(err: unknown, signal?: AbortSignal): boolean {
  if (signal?.aborted) return true;
  if (!err || typeof err !== 'object') return false;
  return (err as { name?: unknown }).name === 'AbortError';
}

function extractHttpErrorDetail(bodyText: string): string {
  const trimmed = bodyText.trim();
  if (!trimmed) return '';
  try {
    const parsed = JSON.parse(trimmed) as Record<string, unknown>;
    if (parsed && typeof parsed === 'object') {
      const errObj = parsed.error;
      if (errObj && typeof errObj === 'object' && typeof (errObj as Record<string, unknown>).message === 'string') {
        return (errObj as Record<string, unknown>).message as string;
      }
      if (typeof errObj === 'string') return errObj;
      if (typeof parsed.message === 'string') return parsed.message;
      if (typeof parsed.detail === 'string') return parsed.detail;
    }
  } catch {
    // Plain text error body
  }
  return trimmed.slice(0, MAX_ERROR_BODY_CHARS);
}

export function buildModelFetchUrl(resolvedUrl: string, useProxy: boolean): string {
  if (useProxy) {
    return `/proxy/${encodeURIComponent(resolvedUrl)}`;
  }
  return resolvedUrl;
}

function validateHttpUrl(urlStr: string): string {
  const trimmed = urlStr.trim();
  if (!trimmed) {
    throw new RecallTransportError('Model endpoint is not configured');
  }
  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    throw new RecallTransportError('Model endpoint URL is invalid');
  }
  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    throw new RecallTransportError('Model endpoint must use http or https');
  }
  return parsed.toString();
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
      throw createAbortError();
    }

    const normalizedEndpoint = normalizeModelEndpoint(request.endpoint, service);
    const resolvedUrl = validateHttpUrl(normalizedEndpoint);
    const fetchUrl = buildModelFetchUrl(resolvedUrl, request.useProxy);

    const ephemeralKey = typeof request.ephemeralApiKey === 'string' ? request.ephemeralApiKey.trim() : '';
    const storedKey = ephemeralKey ? null : await credentials.getApiKey(service);
    const apiKey = ephemeralKey || storedKey || '';
    const secrets = [apiKey, ephemeralKey, storedKey];

    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };
    if (apiKey) {
      headers.Authorization = `Bearer ${apiKey}`;
    }

    const fetchFn = options.fetchImpl ?? globalThis.fetch;
    if (typeof fetchFn !== 'function') {
      throw new RecallTransportError('Fetch API is unavailable');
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
        throw createAbortError();
      }
      const rawMsg = err instanceof Error ? err.message : String(err ?? 'Network error');
      const safeMsg = sanitizeSecretText(rawMsg, secrets) || 'Network request failed';
      throw new RecallTransportError(safeMsg);
    }

    if (!response.ok) {
      let bodyText = '';
      try {
        bodyText = (await response.text()).slice(0, MAX_ERROR_BODY_CHARS);
      } catch {
        bodyText = '';
      }
      const detail = sanitizeSecretText(extractHttpErrorDetail(bodyText), secrets);
      const statusText = sanitizeSecretText(response.statusText || '', secrets);
      const summary = detail || statusText || 'Request failed';
      throw new RecallTransportError(`HTTP ${response.status}: ${summary}`, response.status);
    }

    try {
      return await response.json();
    } catch (err) {
      if (isAbortLikeError(err, signal)) {
        throw createAbortError();
      }
      throw new RecallTransportError('Invalid JSON response from model endpoint', response.status);
    }
  }

  return {
    requestModel,
  };
}
