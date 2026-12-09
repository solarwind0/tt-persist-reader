import DOMPurify from 'dompurify';
import { JSDOM } from 'jsdom';
import { describe, expect, it } from 'vitest';
import {
  extractFrontmatter,
  prepareDocument,
  renderGfmChunk,
  resolvePersistLink,
} from '../src/core/markdown';

const jsdomWindow = new JSDOM('').window;
const purify = DOMPurify(jsdomWindow as unknown as Window & typeof globalThis);
const sanitize = (html: string) =>
  purify.sanitize(html, {
    USE_PROFILES: { html: true },
    FORBID_TAGS: ['script', 'style', 'iframe'],
    ADD_ATTR: ['data-ttpr-href', 'data-ttpr-heading-id', 'target', 'rel'],
  });

describe('markdown frontmatter, link resolution, and sanitization', () => {
  it('extracts YAML frontmatter cleanly', () => {
    const res = extractFrontmatter('---\ntitle: World State\nturn: 12\n---\n# Header\nBody');
    expect(res.frontmatter).toBe('title: World State\nturn: 12');
    expect(res.body).toBe('# Header\nBody');
  });

  it('resolves internal persist/ relative links safely and blocks escapes & javascript URIs', () => {
    expect(resolvePersistLink('persist/index.md', './characters/alice.md')).toEqual({
      kind: 'internal',
      target: 'persist/characters/alice.md',
    });
    expect(resolvePersistLink('persist/characters/alice.md', '../state.md')).toEqual({
      kind: 'internal',
      target: 'persist/state.md',
    });
    expect(resolvePersistLink('persist/index.md', '../../etc/passwd')).toEqual({
      kind: 'blocked',
      target: '../../etc/passwd',
    });
    expect(resolvePersistLink('persist/index.md', 'javascript:alert(1)')).toEqual({
      kind: 'blocked',
      target: 'javascript:alert(1)',
    });
    expect(resolvePersistLink('persist/index.md', 'https://example.com')).toEqual({
      kind: 'external',
      target: 'https://example.com',
    });
    expect(resolvePersistLink('persist/index.md', '#chapter-2')).toEqual({
      kind: 'anchor',
      target: 'chapter-2',
    });
  });

  it('sanitizes malicious HTML and preserves internal navigation attributes', () => {
    const doc = prepareDocument(
      'persist/index.md',
      '# Title\n\nSee [Alice](./characters/alice.md).\n\n<img src=x onerror=alert(1)><script>evil()</script>',
    );
    const html = renderGfmChunk(doc.chunks[0].text, {
      currentFilePath: 'persist/index.md',
      headingIds: doc.chunks[0].headingIds,
      sanitizeHtml: sanitize,
    });
    expect(html).toContain('data-ttpr-href="persist/characters/alice.md"');
    expect(html).not.toContain('<script');
    expect(html).not.toContain('onerror');
  });

  it('preserves single newlines as <br> for non-standard plain-line Markdown like summaries.md', () => {
    const raw = '第1轮：在茶话会相遇\n第2轮：前往图书馆查阅资料\n第3轮：发现隐藏线索';
    const doc = prepareDocument('persist/memory/summaries.md', raw);
    const html = renderGfmChunk(doc.chunks[0].text, {
      currentFilePath: 'persist/memory/summaries.md',
      headingIds: doc.chunks[0].headingIds,
      sanitizeHtml: sanitize,
    });
    expect(html).toContain('<br>');
    expect(html.match(/<br\s*\/?>/g)?.length).toBe(2);
  });
});

describe('large summaries.md progressive chunking & TOC performance', () => {
  it('splits a 2,500-line summaries.md into bounded chunks without breaking code fences', () => {
    const sections: string[] = [];
    for (let turn = 1; turn <= 125; turn++) {
      sections.push(
        `## Turn ${turn} Summary`,
        '',
        `Summary paragraph for turn ${turn} with details about the ongoing story arc.`,
        '- Event A occurred in the tavern.',
        '- Event B updated character relationships.',
        '```yaml',
        `# Fake heading inside fence for turn ${turn}`,
        `turn: ${turn}`,
        'status: ok',
        '```',
        '',
        ...Array.from({ length: 10 }, (_, k) => `Detail line ${k + 1} for turn ${turn}.`),
        '',
      );
    }
    const hugeSummaries = sections.join('\n');

    const start = performance.now();
    const doc = prepareDocument('persist/summaries.md', hugeSummaries);
    const elapsedMs = performance.now() - start;

    expect(doc.isLarge).toBe(true);
    expect(doc.totalLines).toBeGreaterThan(2400);
    expect(doc.chunks.length).toBeGreaterThan(8);
    // All 125 real headings extracted; fake "# Fake heading inside fence" ignored!
    expect(doc.toc).toHaveLength(125);
    expect(doc.toc[0].text).toBe('Turn 1 Summary');
    expect(doc.toc[124].text).toBe('Turn 125 Summary');
    expect(doc.toc[124].chunkIndex).toBe(doc.chunks.length - 1);
    // Verify no chunk has unbalanced code fences
    for (const chunk of doc.chunks) {
      const fenceCount = (chunk.text.match(/^```/gm) ?? []).length;
      expect(fenceCount % 2).toBe(0);
    }
    // Single-pass prep should be blazing fast
    expect(elapsedMs).toBeLessThan(150);
  });
});
