import { diffArrays, diffWordsWithSpace } from 'diff';

export interface InlineToken {
  text: string;
  kind: 'same' | 'added' | 'removed';
}

export interface DiffRow {
  kind: 'context' | 'added' | 'removed';
  oldLine: number | null;
  newLine: number | null;
  text: string;
  inlineTokens?: InlineToken[];
}

export interface SplitDiffRow {
  left: DiffRow | null;
  right: DiffRow | null;
}

export interface DiffHunkSegment {
  kind: 'hunk';
  id: string;
  rows: DiffRow[];
}

export interface DiffCollapsedSegment {
  kind: 'collapsed';
  id: string;
  hiddenCount: number;
  oldStart: number;
  newStart: number;
  lines: string[];
}

export type DiffSegment = DiffHunkSegment | DiffCollapsedSegment;

export interface DiffResult {
  identical: boolean;
  tooLarge: boolean;
  oldEndsWithNewline: boolean;
  newEndsWithNewline: boolean;
  trailingNewlineChanged: boolean;
  lineEndingOnlyChanged: boolean;
  middleLines: number;
  middleChars: number;
  skippedCommonLines: number;
  addedCount: number;
  removedCount: number;
  segments: DiffSegment[];
}

export interface ComputeDiffOptions {
  contextLines?: number;
  force?: boolean;
  maxMiddleLines?: number;
  maxMiddleChars?: number;
}

const DEFAULT_CONTEXT_LINES = 4;
const DEFAULT_MAX_MIDDLE_LINES = 8_000;
const DEFAULT_MAX_MIDDLE_CHARS = 400_000;
const INLINE_DIFF_MAX_PAIR_LINES = 40;
const INLINE_DIFF_MAX_LINE_CHARS = 1_500;

function normalizeLineEndings(text: string): string {
  return text.replace(/\r\n?/g, '\n');
}

function splitNormalizedLines(normalized: string): string[] {
  if (!normalized) return [];
  const parts = normalized.split('\n');
  // Avoid spurious trailing empty line if file ends with \n
  if (parts.length > 1 && parts[parts.length - 1] === '') {
    parts.pop();
  }
  return parts;
}

function attachInlineDiffs(rows: DiffRow[]): void {
  let i = 0;
  while (i < rows.length) {
    if (rows[i].kind !== 'removed') {
      i++;
      continue;
    }
    const remStart = i;
    while (i < rows.length && rows[i].kind === 'removed') i++;
    const addStart = i;
    while (i < rows.length && rows[i].kind === 'added') i++;

    const remCount = addStart - remStart;
    const addCount = i - addStart;
    if (
      remCount === 0 ||
      addCount === 0 ||
      remCount > INLINE_DIFF_MAX_PAIR_LINES ||
      addCount > INLINE_DIFF_MAX_PAIR_LINES
    ) {
      continue;
    }

    const pairCount = Math.min(remCount, addCount);
    for (let k = 0; k < pairCount; k++) {
      const remRow = rows[remStart + k];
      const addRow = rows[addStart + k];
      if (
        remRow.text.length > INLINE_DIFF_MAX_LINE_CHARS ||
        addRow.text.length > INLINE_DIFF_MAX_LINE_CHARS
      ) {
        continue;
      }
      const parts = diffWordsWithSpace(remRow.text, addRow.text);
      const leftTokens: InlineToken[] = [];
      const rightTokens: InlineToken[] = [];
      for (const part of parts) {
        if (part.added) {
          rightTokens.push({ text: part.value, kind: 'added' });
        } else if (part.removed) {
          leftTokens.push({ text: part.value, kind: 'removed' });
        } else {
          leftTokens.push({ text: part.value, kind: 'same' });
          rightTokens.push({ text: part.value, kind: 'same' });
        }
      }
      remRow.inlineTokens = leftTokens;
      addRow.inlineTokens = rightTokens;
    }
  }
}

interface RawBlock {
  kind: 'same' | 'added' | 'removed';
  lines: string[];
  oldStart: number;
  newStart: number;
}

function collapseRawBlocks(blocks: RawBlock[], contextLines: number): DiffSegment[] {
  const segments: DiffSegment[] = [];
  let currentHunkRows: DiffRow[] = [];
  let segSeq = 0;

  const flushHunk = () => {
    if (currentHunkRows.length === 0) return;
    attachInlineDiffs(currentHunkRows);
    segments.push({
      kind: 'hunk',
      id: `hunk-${segSeq++}`,
      rows: currentHunkRows,
    });
    currentHunkRows = [];
  };

  for (let b = 0; b < blocks.length; b++) {
    const block = blocks[b];
    if (block.kind === 'added') {
      for (let i = 0; i < block.lines.length; i++) {
        currentHunkRows.push({
          kind: 'added',
          oldLine: null,
          newLine: block.newStart + i,
          text: block.lines[i],
        });
      }
      continue;
    }

    if (block.kind === 'removed') {
      for (let i = 0; i < block.lines.length; i++) {
        currentHunkRows.push({
          kind: 'removed',
          oldLine: block.oldStart + i,
          newLine: null,
          text: block.lines[i],
        });
      }
      continue;
    }

    // Same (unchanged) block
    const hasPrevChange = b > 0;
    const hasNextChange = b < blocks.length - 1;
    const len = block.lines.length;

    const leadKeep = hasPrevChange ? Math.min(contextLines, len) : 0;
    const tailKeep = hasNextChange ? Math.min(contextLines, len - leadKeep) : 0;
    const hiddenCount = len - leadKeep - tailKeep;

    if (hiddenCount <= 2) {
      // Too small to bother folding; emit all as context lines
      for (let i = 0; i < len; i++) {
        currentHunkRows.push({
          kind: 'context',
          oldLine: block.oldStart + i,
          newLine: block.newStart + i,
          text: block.lines[i],
        });
      }
      continue;
    }

    for (let i = 0; i < leadKeep; i++) {
      currentHunkRows.push({
        kind: 'context',
        oldLine: block.oldStart + i,
        newLine: block.newStart + i,
        text: block.lines[i],
      });
    }

    flushHunk();

    segments.push({
      kind: 'collapsed',
      id: `fold-${segSeq++}`,
      hiddenCount,
      oldStart: block.oldStart + leadKeep,
      newStart: block.newStart + leadKeep,
      lines: block.lines.slice(leadKeep, len - tailKeep),
    });

    for (let i = len - tailKeep; i < len; i++) {
      currentHunkRows.push({
        kind: 'context',
        oldLine: block.oldStart + i,
        newLine: block.newStart + i,
        text: block.lines[i],
      });
    }
  }

  flushHunk();
  return segments;
}

/**
 * Compute line-level diff with O(N) common prefix/suffix fast-path and automatic context folding.
 * Designed so appending lines to a 3,000-line summaries.md runs in < 5ms.
 */
export function computeLineDiff(
  oldText: string,
  newText: string,
  options?: ComputeDiffOptions,
): DiffResult {
  const contextLines = options?.contextLines ?? DEFAULT_CONTEXT_LINES;
  const maxMiddleLines = options?.maxMiddleLines ?? DEFAULT_MAX_MIDDLE_LINES;
  const maxMiddleChars = options?.maxMiddleChars ?? DEFAULT_MAX_MIDDLE_CHARS;
  const force = options?.force ?? false;

  const oldNormalized = normalizeLineEndings(oldText);
  const newNormalized = normalizeLineEndings(newText);
  const oldEndsWithNewline = oldNormalized.endsWith('\n');
  const newEndsWithNewline = newNormalized.endsWith('\n');

  const oldLines = splitNormalizedLines(oldNormalized);
  const newLines = splitNormalizedLines(newNormalized);
  const trailingNewlineChanged =
    oldLines.length > 0 && newLines.length > 0 && oldEndsWithNewline !== newEndsWithNewline;

  // 1) O(N) common prefix trim
  let prefixLen = 0;
  const minLen = Math.min(oldLines.length, newLines.length);
  while (prefixLen < minLen && oldLines[prefixLen] === newLines[prefixLen]) {
    prefixLen++;
  }

  // Normalized lines match completely — check trailing newline and line-ending-only differences
  if (prefixLen === oldLines.length && prefixLen === newLines.length) {
    const lineEndingOnlyChanged = !trailingNewlineChanged && oldText !== newText;
    const identical = !trailingNewlineChanged && !lineEndingOnlyChanged;
    return {
      identical,
      tooLarge: false,
      oldEndsWithNewline,
      newEndsWithNewline,
      trailingNewlineChanged,
      lineEndingOnlyChanged,
      middleLines: 0,
      middleChars: 0,
      skippedCommonLines: prefixLen,
      addedCount: 0,
      removedCount: 0,
      segments: [],
    };
  }

  // 2) O(N) common suffix trim
  let suffixLen = 0;
  while (
    suffixLen < oldLines.length - prefixLen &&
    suffixLen < newLines.length - prefixLen &&
    oldLines[oldLines.length - 1 - suffixLen] === newLines[newLines.length - 1 - suffixLen]
  ) {
    suffixLen++;
  }

  const oldMid = oldLines.slice(prefixLen, oldLines.length - suffixLen);
  const newMid = newLines.slice(prefixLen, newLines.length - suffixLen);
  const middleLines = oldMid.length + newMid.length;
  let middleChars = 0;
  for (const l of oldMid) middleChars += l.length + 1;
  for (const l of newMid) middleChars += l.length + 1;

  // 3) Huge-diff safety guardrail
  if (!force && (middleLines > maxMiddleLines || middleChars > maxMiddleChars)) {
    return {
      identical: false,
      tooLarge: true,
      oldEndsWithNewline,
      newEndsWithNewline,
      trailingNewlineChanged,
      lineEndingOnlyChanged: false,
      middleLines,
      middleChars,
      skippedCommonLines: prefixLen + suffixLen,
      addedCount: 0,
      removedCount: 0,
      segments: [],
    };
  }

  // 4) Run Myers diff ONLY on the changed middle region
  const rawBlocks: RawBlock[] = [];
  let oldCursor = 1;
  let newCursor = 1;

  if (prefixLen > 0) {
    rawBlocks.push({
      kind: 'same',
      lines: oldLines.slice(0, prefixLen),
      oldStart: oldCursor,
      newStart: newCursor,
    });
    oldCursor += prefixLen;
    newCursor += prefixLen;
  }

  let addedCount = 0;
  let removedCount = 0;

  if (oldMid.length === 0 && newMid.length > 0) {
    rawBlocks.push({
      kind: 'added',
      lines: newMid,
      oldStart: oldCursor,
      newStart: newCursor,
    });
    addedCount += newMid.length;
    newCursor += newMid.length;
  } else if (newMid.length === 0 && oldMid.length > 0) {
    rawBlocks.push({
      kind: 'removed',
      lines: oldMid,
      oldStart: oldCursor,
      newStart: newCursor,
    });
    removedCount += oldMid.length;
    oldCursor += oldMid.length;
  } else if (oldMid.length > 0 && newMid.length > 0) {
    const parts = diffArrays(oldMid, newMid);
    for (const part of parts) {
      const val = part.value;
      if (part.added) {
        rawBlocks.push({ kind: 'added', lines: val, oldStart: oldCursor, newStart: newCursor });
        addedCount += val.length;
        newCursor += val.length;
      } else if (part.removed) {
        rawBlocks.push({ kind: 'removed', lines: val, oldStart: oldCursor, newStart: newCursor });
        removedCount += val.length;
        oldCursor += val.length;
      } else {
        rawBlocks.push({ kind: 'same', lines: val, oldStart: oldCursor, newStart: newCursor });
        oldCursor += val.length;
        newCursor += val.length;
      }
    }
  }

  if (suffixLen > 0) {
    rawBlocks.push({
      kind: 'same',
      lines: oldLines.slice(oldLines.length - suffixLen),
      oldStart: oldCursor,
      newStart: newCursor,
    });
  }

  const segments = collapseRawBlocks(rawBlocks, contextLines);

  return {
    identical: false,
    tooLarge: false,
    oldEndsWithNewline,
    newEndsWithNewline,
    trailingNewlineChanged,
    lineEndingOnlyChanged: false,
    middleLines,
    middleChars,
    skippedCommonLines: prefixLen + suffixLen,
    addedCount,
    removedCount,
    segments,
  };
}

export function expandCollapsedSegment(segment: DiffCollapsedSegment): DiffRow[] {
  return segment.lines.map((line, i) => ({
    kind: 'context',
    oldLine: segment.oldStart + i,
    newLine: segment.newStart + i,
    text: line,
  }));
}

export function buildSplitRows(rows: readonly DiffRow[]): SplitDiffRow[] {
  const split: SplitDiffRow[] = [];
  let i = 0;

  while (i < rows.length) {
    const row = rows[i];
    if (row.kind === 'context') {
      split.push({ left: row, right: row });
      i++;
      continue;
    }

    if (row.kind === 'removed') {
      const removed: DiffRow[] = [];
      while (i < rows.length && rows[i].kind === 'removed') {
        removed.push(rows[i]);
        i++;
      }
      const added: DiffRow[] = [];
      while (i < rows.length && rows[i].kind === 'added') {
        added.push(rows[i]);
        i++;
      }
      const maxLen = Math.max(removed.length, added.length);
      for (let k = 0; k < maxLen; k++) {
        split.push({
          left: removed[k] ?? null,
          right: added[k] ?? null,
        });
      }
      continue;
    }

    // Standalone added line
    split.push({ left: null, right: row });
    i++;
  }

  return split;
}
