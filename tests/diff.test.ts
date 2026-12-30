import { describe, expect, it } from 'vitest';
import { buildSplitRows, computeLineDiff, expandCollapsedSegment } from '../src/core/diff';

describe('computeLineDiff large-file fast path and folding', () => {
  it('detects identical files immediately', () => {
    const text = 'line1\nline2\nline3\n';
    const res = computeLineDiff(text, text);
    expect(res.identical).toBe(true);
    expect(res.oldEndsWithNewline).toBe(true);
    expect(res.newEndsWithNewline).toBe(true);
    expect(res.trailingNewlineChanged).toBe(false);
    expect(res.lineEndingOnlyChanged).toBe(false);
    expect(res.segments).toHaveLength(0);
  });

  it('handles 3,000-line incremental summaries.md append in milliseconds with context folding', () => {
    const baseLines = Array.from({ length: 3000 }, (_, i) => `Turn ${i + 1}: event summary line.`);
    const oldText = baseLines.join('\n');
    const newText = [
      ...baseLines,
      '## Turn 3001',
      '- New incremental summary line A',
      '- New incremental summary line B',
    ].join('\n');

    const start = performance.now();
    const res = computeLineDiff(oldText, newText, { contextLines: 4 });
    const elapsedMs = performance.now() - start;

    expect(res.identical).toBe(false);
    expect(res.tooLarge).toBe(false);
    expect(res.skippedCommonLines).toBe(3000);
    expect(res.addedCount).toBe(3);
    expect(res.removedCount).toBe(0);
    expect(elapsedMs).toBeLessThan(80);

    // Expect 1 collapsed prefix segment (~2996 hidden lines) + 1 small hunk (4 context + 3 added)
    expect(res.segments).toHaveLength(2);
    expect(res.segments[0].kind).toBe('collapsed');
    if (res.segments[0].kind === 'collapsed') {
      expect(res.segments[0].hiddenCount).toBe(2996);
      const expanded = expandCollapsedSegment(res.segments[0]);
      expect(expanded).toHaveLength(2996);
      expect(expanded[0].oldLine).toBe(1);
    }
    expect(res.segments[1].kind).toBe('hunk');
    if (res.segments[1].kind === 'hunk') {
      expect(res.segments[1].rows).toHaveLength(7);
    }
  });

  it('produces inline word tokens and side-by-side split rows for modifications', () => {
    const oldText = ['alpha', 'status: calm', 'omega'].join('\n');
    const newText = ['alpha', 'status: alert', 'omega'].join('\n');

    const res = computeLineDiff(oldText, newText);
    expect(res.addedCount).toBe(1);
    expect(res.removedCount).toBe(1);

    const hunk = res.segments.find((s) => s.kind === 'hunk');
    expect(hunk).toBeDefined();
    if (hunk && hunk.kind === 'hunk') {
      const removed = hunk.rows.find((r) => r.kind === 'removed');
      const added = hunk.rows.find((r) => r.kind === 'added');
      expect(removed?.inlineTokens?.some((t) => t.kind === 'removed' && t.text.includes('calm'))).toBe(true);
      expect(added?.inlineTokens?.some((t) => t.kind === 'added' && t.text.includes('alert'))).toBe(true);

      const split = buildSplitRows(hunk.rows);
      expect(split).toHaveLength(3);
      expect(split[1].left?.kind).toBe('removed');
      expect(split[1].right?.kind).toBe('added');
    }
  });

  it('triggers huge-file guardrail when middle region exceeds limit unless forced', () => {
    const oldText = Array.from({ length: 120 }, (_, i) => `old-${i}`).join('\n');
    const newText = Array.from({ length: 120 }, (_, i) => `new-${i}`).join('\n');

    const guarded = computeLineDiff(oldText, newText, { maxMiddleLines: 100 });
    expect(guarded.tooLarge).toBe(true);
    expect(guarded.segments).toHaveLength(0);

    const forced = computeLineDiff(oldText, newText, { maxMiddleLines: 100, force: true });
    expect(forced.tooLarge).toBe(false);
    expect(forced.addedCount).toBe(120);
    expect(forced.removedCount).toBe(120);
  });
});

describe('computeLineDiff line endings and trailing newline metadata', () => {
  it('detects trailing newline addition (a vs a\\n) as non-identical', () => {
    const res = computeLineDiff('a', 'a\n');
    expect(res.identical).toBe(false);
    expect(res.oldEndsWithNewline).toBe(false);
    expect(res.newEndsWithNewline).toBe(true);
    expect(res.trailingNewlineChanged).toBe(true);
    expect(res.lineEndingOnlyChanged).toBe(false);
    expect(res.addedCount).toBe(0);
    expect(res.removedCount).toBe(0);
    expect(res.segments).toHaveLength(0);
  });

  it('detects trailing newline removal (a\\n vs a) as non-identical', () => {
    const res = computeLineDiff('a\n', 'a');
    expect(res.identical).toBe(false);
    expect(res.oldEndsWithNewline).toBe(true);
    expect(res.newEndsWithNewline).toBe(false);
    expect(res.trailingNewlineChanged).toBe(true);
    expect(res.lineEndingOnlyChanged).toBe(false);
  });

  it('detects CRLF vs LF and standalone CR vs LF as lineEndingOnlyChanged', () => {
    const crlfVsLf = computeLineDiff('a\r\nb\r\n', 'a\nb\n');
    expect(crlfVsLf.identical).toBe(false);
    expect(crlfVsLf.lineEndingOnlyChanged).toBe(true);
    expect(crlfVsLf.trailingNewlineChanged).toBe(false);
    expect(crlfVsLf.oldEndsWithNewline).toBe(true);
    expect(crlfVsLf.newEndsWithNewline).toBe(true);
    expect(crlfVsLf.addedCount).toBe(0);
    expect(crlfVsLf.removedCount).toBe(0);

    const crVsLf = computeLineDiff('a\rb\rc', 'a\nb\nc');
    expect(crVsLf.identical).toBe(false);
    expect(crVsLf.lineEndingOnlyChanged).toBe(true);
    expect(crVsLf.trailingNewlineChanged).toBe(false);
    expect(crVsLf.oldEndsWithNewline).toBe(false);
    expect(crVsLf.newEndsWithNewline).toBe(false);
  });

  it('normalizes standalone CR lines cleanly during real content diffs', () => {
    const res = computeLineDiff('alpha\rold line\romega', 'alpha\rnew line\romega\r');
    expect(res.identical).toBe(false);
    expect(res.addedCount).toBe(1);
    expect(res.removedCount).toBe(1);
    expect(res.oldEndsWithNewline).toBe(false);
    expect(res.newEndsWithNewline).toBe(true);
    expect(res.trailingNewlineChanged).toBe(true);
    expect(res.lineEndingOnlyChanged).toBe(false);
  });

  it('does not falsely flag trailingNewlineChanged when comparing empty file to newly added file', () => {
    const added = computeLineDiff('', 'line 1\nline 2\n');
    expect(added.identical).toBe(false);
    expect(added.addedCount).toBe(2);
    expect(added.oldEndsWithNewline).toBe(false);
    expect(added.newEndsWithNewline).toBe(true);
    expect(added.trailingNewlineChanged).toBe(false);
    expect(added.lineEndingOnlyChanged).toBe(false);

    const empty = computeLineDiff('', '');
    expect(empty.identical).toBe(true);
    expect(empty.trailingNewlineChanged).toBe(false);
    expect(empty.lineEndingOnlyChanged).toBe(false);
  });
});
