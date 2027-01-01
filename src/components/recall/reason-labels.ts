import type { MessageKey } from '../../i18n/types';

export const KNOWN_RECALL_REASON_KEYS: Readonly<Record<string, MessageKey>> = {
  'http-401': 'recall.reason.http-401',
  'http-404': 'recall.reason.http-404',
  'http-429': 'recall.reason.http-429',
  'network-error': 'recall.reason.network-error',
  'index-incomplete': 'recall.reason.index-incomplete',
  'events-truncated': 'recall.reason.events-truncated',
  'late-prewarm': 'recall.reason.late-prewarm',
  'dimension-mismatch-rebuild': 'recall.reason.dimension-mismatch-rebuild',
  'no-document': 'recall.reason.no-document',
  timeout: 'recall.reason.timeout',
  cancelled: 'recall.reason.cancelled',
};

export function formatRecallReason(
  rawCode: string,
  t: (key: MessageKey, params?: Record<string, string | number>) => string,
): string {
  const normalized = rawCode.trim();
  const key = KNOWN_RECALL_REASON_KEYS[normalized];
  return key ? t(key) : rawCode;
}
