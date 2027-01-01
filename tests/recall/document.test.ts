import { createHash } from 'node:crypto';
import { describe, expect, it } from 'vitest';
import {
  computeContentHash, DEFAULT_RECALL_SETTINGS, mergeRecallSettings, normalizeRecallSettings,
  parseSummaryDocument, renderSummaryWindow, resolveSummaryPathFromManifest, sanitizeMacroOutput,
  validateSummaryFilePath,
} from '../../src/recall';
import { buildPushQuery } from '../../src/recall/query-builder';

const meta = {
  source: { kind: 'running', stableChatId: 'chat', runId: 'run', invocationId: '1' },
  path: 'persist/memory/summaries.md', pathSource: 'auto-memory',
} as const;

describe('schema normalization', () => {
  it('defaults safely and rejects untyped switches, non-finite values, and injected keys at every level', () => {
    expect(normalizeRecallSettings(null)).toEqual(DEFAULT_RECALL_SETTINGS);
    const config = normalizeRecallSettings({ enabled: 'true', apiKey: 'secret', window: { from: 900, to: 20 },
      push: { tailLines: -1, timeoutMs: Infinity, queryMode: 'bogus' }, pull: { topK: 50 },
      embedding: { dimensions: null, apiKey: 'secret', batchSize: -1 }, rerank: { apiKey: 'secret', threshold: 4 } });
    expect(config).toMatchObject({ enabled: false, window: { from: 500, to: 500 },
      push: { tailLines: 1, timeoutMs: 4000, queryMode: 'combined' }, pull: { topK: 10 },
      embedding: { dimensions: null, batchSize: 1 }, rerank: { threshold: 1 } });
    const merged = mergeRecallSettings(config, { embedding: { model: ' x ', apiKey: 'secret' }, apiKey: 'secret' });
    expect(merged.embedding).toMatchObject({ model: 'x', dimensions: null, batchSize: 1, queryInstruction: '' });
    expect(JSON.stringify(merged)).not.toContain('secret');
    expect(config.embedding.model).not.toBe('x');
  });

  it('normalizes embedding.queryInstruction by trimming, clamping to 500 code points, and defaulting to empty', () => {
    expect(DEFAULT_RECALL_SETTINGS.embedding.queryInstruction).toBe('');
    expect(normalizeRecallSettings({ embedding: { queryInstruction: '  Retrieve past clues  ' } }).embedding.queryInstruction)
      .toBe('Retrieve past clues');
    expect(normalizeRecallSettings({ embedding: { queryInstruction: 123 } }).embedding.queryInstruction).toBe('');
    const oversized = '  ' + '🌲'.repeat(520) + '  ';
    const clamped = normalizeRecallSettings({ embedding: { queryInstruction: oversized } }).embedding.queryInstruction!;
    expect(Array.from(clamped)).toHaveLength(500);
    expect(clamped).toBe('🌲'.repeat(500));
    const cleared = mergeRecallSettings(
      normalizeRecallSettings({ embedding: { queryInstruction: 'Keep me' } }),
      { embedding: { queryInstruction: '   ' } },
    );
    expect(cleared.embedding.queryInstruction).toBe('');
  });
});

describe('summary parser', () => {
  it('maps trimmed repeated chunks to their own UTF-16 offsets', () => {
    const text = '🌲'.repeat(198);
    const doc = parseSummaryDocument(text + '    ' + text + '\nnext', meta);
    expect(doc.entries.map(e => [e.charStart, e.charEnd])).toEqual([[0, 396], [400, 796], [0, 4]]);
    for (const e of doc.entries) expect(e.lineText.slice(e.charStart, e.charEnd)).toBe(e.text);
  });
  it.each(['', 'abc', '树🌲', 'b'.repeat(55), 'x'.repeat(56), '词'.repeat(1000)])('hashes UTF-8 with SHA-256 %#', text => {
    expect(computeContentHash(text)).toBe(createHash('sha256').update(text).digest('hex'));
  });
  it('keeps independent positions for identical Markdown lines and original file identity', () => {
    const doc = parseSummaryDocument('\uFEFF # 标题 \r\n\t \r树🌲\n\r树🌲 ', { ...meta, sha256: 'file' });
    expect(doc.sha256).toBe('file');
    expect(doc.logicalLines.map(line => [line.ordinal, line.lineNo, line.text])).toEqual([
      [1, 1, '# 标题'], [2, 3, '树🌲'], [3, 5, '树🌲'],
    ]);
    expect(doc.entries[1]).toMatchObject({ hash: doc.entries[2].hash, byteLength: 7, chunkIndex: 0 });
  });
  it('splits at punctuation then at Unicode boundaries while retaining the display line', () => {
    const text = '文'.repeat(190) + '。' + '🌲'.repeat(401);
    const { entries, logicalLines } = parseSummaryDocument('\n' + text, meta);
    expect(logicalLines).toHaveLength(1);
    expect(entries.map(entry => [...entry.text].length)).toEqual([191, 200, 200, 1]);
    entries.forEach((entry, chunkIndex) => expect(entry).toMatchObject({ lineNo: 2, ordinal: 1, lineText: text, chunkIndex }));
    expect(entries.map(entry => entry.text).join('')).toBe(text);
  });
});

describe('manifest evidence', () => {
  const auto = { mode: 'auto' } as const;
  const root = 'persist/summaries.md';
  const nested = 'persist/a/b/summaries.md';
  const shallow = 'persist/b/summaries.md';
  const manifest = (...paths: string[]) => ({ files: paths.map(path => ({ path, source: 'snapshot' })) });
  it('prioritizes standard locations, preference, depth, and lexicographic order', () => {
    const resolve = resolveSummaryPathFromManifest;
    expect(resolve(manifest(root, meta.path), auto)?.pathSource).toBe('auto-memory');
    expect(resolve(manifest(nested, root), { ...auto, preferredPath: nested })?.pathSource).toBe('auto-root');
    expect(resolve(manifest(nested, shallow), auto)).toEqual({ path: shallow, pathSource: 'auto-manifest' });
    expect(resolve(manifest(nested, shallow), { ...auto, preferredPath: nested })?.path).toBe(nested);
    expect(resolve(manifest('persist/c/summaries.md', shallow), auto)?.path).toBe(shallow);
  });
  it('requires independent evidence for manual paths and explicit overrides', () => {
    const path = 'persist/note.md';
    const manual = { mode: 'manual', manualPath: path } as const;
    expect(resolveSummaryPathFromManifest(manifest(path), manual)?.pathSource).toBe('manual');
    expect(resolveSummaryPathFromManifest(manifest(root), manual)).toBeNull();
    const explicit = { ...auto, explicitFilePath: path, allowCustomFilePath: true };
    expect(resolveSummaryPathFromManifest(manifest(path), explicit)?.pathSource).toBe('tool-arg');
    expect(resolveSummaryPathFromManifest(manifest(root), explicit)).toBeNull();
    expect(resolveSummaryPathFromManifest(manifest(path, root), { ...explicit, allowCustomFilePath: false })).toBeNull();
    for (const input of [manifest(), { ...manifest(root), stateMismatch: true },
      { files: [{ path: root, source: 'manual' }, { path: nested, source: 'replay', deletedInTarget: true }] }]) {
      expect(resolveSummaryPathFromManifest(input, auto)).toBeNull();
    }
  });
  it.each(['/persist/a', 'C:\\persist\\a', '\\\\server\\persist\\a', 'persist/a\u0000b', './persist/a',
    'persist/../a', 'persist/./a', 'persist/..\\x', 'other/a', 'persist/', 'persist/D:/secret'])('rejects %s', path => {
    expect(validateSummaryFilePath(path)).toBeNull();
  });
});

describe('frozen window and passive query', () => {
  it('caps the assembled user and tail query including newline separators by code point', () => {
    const push = { ...DEFAULT_RECALL_SETTINGS.push, userMaxChars: 4000 };
    expect(buildPushQuery('🌲'.repeat(2200), ['🌳'.repeat(300)], push))
      .toBe('🌲'.repeat(2200) + '\n' + '🌳'.repeat(199));
    expect(buildPushQuery('x'.repeat(4000), [], push)).toHaveLength(2400);
  });
  const tailLines = Array.from({ length: 100 }, (_, i) => String(i + 1));
  const frozen = { tailLines, windowEnabled: true, defaultFrom: 31, defaultTo: 60 };
  it('keeps chronological order and clamps both endpoints', () => {
    expect(renderSummaryWindow(frozen).text.split('\n')).toEqual(tailLines.slice(40, 70));
    expect(renderSummaryWindow({ ...frozen, tailLines: tailLines.slice(0, 20) }).text).toBe('');
    expect(renderSummaryWindow(frozen, ['1', '2']).range).toEqual({ from: 1, to: 2, returnedLines: 2 });
    expect(renderSummaryWindow({ ...frozen, windowEnabled: false }).text).toBe('');
  });
  it('rejects malformed arguments and neutralizes nested macros', () => {
    for (const args of [[1], [1, 2, 3], [0, 1], [-1, 1], [1.2, 3], ['1e1', '20'], [4, 2], [1, 501]]) {
      expect(renderSummaryWindow(frozen, args)).toMatchObject({ text: '', reason: 'invalid-range' });
    }
    const { text } = renderSummaryWindow({ ...frozen, tailLines: ['{{setvar::x}}'] }, [1, 1]);
    expect(text).toContain('setvar::x');
    expect(text).not.toMatch(/\{\{|\}\}/);
    expect(sanitizeMacroOutput(text)).toBe(text);
  });
  it('uses Unicode code points and skips empty input', () => {
    const push = { ...DEFAULT_RECALL_SETTINGS.push, userMaxChars: 2, tailLines: 1 };
    expect(buildPushQuery('🌲树叶', tailLines, push)).toBe('🌲树\n100');
    expect(buildPushQuery('🌲树叶', tailLines, { ...push, queryMode: 'tail' })).toBe('100');
    expect(buildPushQuery('🌲树叶', tailLines, { ...push, queryMode: 'user' })).toBe('🌲树');
    expect(buildPushQuery('  ', [], push)).toBeNull();
  });
});
