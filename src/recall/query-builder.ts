import { RECALL_LIMITS, type RecallSettings } from './contracts';

export function limitQueryBody(text: string, prefix = '') {
  const remaining = RECALL_LIMITS.queryTotalMaxCodePoints - Array.from(prefix).length;
  return Array.from(text).slice(0, Math.max(0, remaining)).join('');
}

export function buildPushQuery(userMessage: string, lines: readonly string[], push: RecallSettings['push']) {
  const parts: string[] = [];
  if (push.queryMode !== 'tail') {
    parts.push(Array.from(userMessage.trim()).slice(0, push.userMaxChars).join(''));
  }
  if (push.queryMode !== 'user' && push.tailLines > 0) parts.push(...lines.slice(-push.tailLines));
  return limitQueryBody(parts.map(part => part.trim()).filter(Boolean).join('\n')).trimEnd() || null;
}
