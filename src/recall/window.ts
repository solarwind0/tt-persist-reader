import type { FrozenRecallExtra } from './contracts';

export function sanitizeMacroOutput(text: string): string {
  return text.replace(/\{{2,}/g, group => '｛'.repeat(group.length))
    .replace(/\}{2,}/g, group => '｝'.repeat(group.length));
}

type WindowSnapshot = Pick<FrozenRecallExtra, 'tailLines' | 'defaultFrom' | 'defaultTo' | 'windowEnabled'>;

export function renderSummaryWindow(frozen: WindowSnapshot, rawArgs: readonly unknown[] = []) {
  const [first, last] = rawArgs.length ? rawArgs : [frozen.defaultFrom, frozen.defaultTo];
  function parse(value: unknown) {
    if (typeof value === 'number') return value;
    return typeof value === 'string' && /^\d+$/.test(value.trim()) ? Number(value) : 0;
  }
  const from = parse(first), to = parse(last);
  const empty = (reason: string) => ({ text: '', range: undefined, reason });
  if (!frozen.windowEnabled) return empty('window-disabled');
  if ((rawArgs.length && rawArgs.length !== 2) || !Number.isInteger(from) || !Number.isInteger(to)
    || from < 1 || to < from || to > 500) return empty('invalid-range');
  const lines = frozen.tailLines;
  const start = Math.max(0, lines.length - to);
  const end = Math.max(0, lines.length - from + 1);
  const selected = lines.slice(start, end);
  return { text: sanitizeMacroOutput(selected.join('\n')),
    range: { from, to, returnedLines: selected.length }, reason: undefined };
}
