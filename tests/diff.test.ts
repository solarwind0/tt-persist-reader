import { describe, expect, it } from 'vitest';
import { buildSplitRows, computeLineDiff, expandCollapsedSegment } from '../src/core/diff';

describe('computeLineDiff large-file fast path and folding', () => {
  it('detects identical files immediately', () => {
    const text = 'line1\nline2\nline3\n';
    const res = computeLineDiff(text, text);
    expect(res.identical).toBe(true);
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
