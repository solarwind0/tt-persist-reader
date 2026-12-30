import DOMPurify from 'dompurify';
import { JSDOM } from 'jsdom';
import { describe, expect, it } from 'vitest';
import {
  extractFrontmatter,
  prepareDocument,
  renderGfmChunk,
  renderPreparedChunk,
  resolvePersistLink,
} from '../src/core/markdown';

const jsdomWindow = new JSDOM('').window;
const purify = DOMPurify(jsdomWindow as unknown as Window & typeof globalThis);
const sanitize = (html: string) =>
  purify.sanitize(html, {
    USE_PROFILES: { html: true },
    FORBID_TAGS: [
      'script',
      'style',
      'iframe',
      'object',
      'embed',
      'form',
      'input',
      'textarea',
      'button',
      'meta',
      'link',
      'base',
    ],
    ADD_ATTR: ['data-ttpr-href', 'data-ttpr-fragment', 'data-ttpr-heading-id', 'target', 'rel'],
  });

describe('markdown frontmatter, link resolution, and sanitization', () => {
  it('extracts YAML frontmatter cleanly', () => {
    const res = extractFrontmatter('---\ntitle: World State\nturn: 12\n---\n# Header\nBody');
    expect(res.frontmatter).toBe('title: World State\nturn: 12');
    expect(res.body).toBe('# Header\nBody');
  });

  it('handles UTF-8 BOM, CRLF/CR line endings, and trailing horizontal whitespace on frontmatter delimiters', () => {
    const crlfBom = '\uFEFF---  \t\r\ntitle: World State\r\nstatus: active\r\n--- \t\r\n# Header\r\nLine 2';
    const res1 = extractFrontmatter(crlfBom);
    expect(res1.frontmatter).toBe('title: World State\nstatus: active');
    expect(res1.body).toBe('# Header\nLine 2');

    const standaloneCr = '---\rtitle: Legacy CR\r---\r# Heading\rBody';
    const res2 = extractFrontmatter(standaloneCr);
    expect(res2.frontmatter).toBe('title: Legacy CR');
    expect(res2.body).toBe('# Heading\nBody');

    const eofClosing = '\uFEFF---\ntitle: Only Meta\n---   ';
    const res3 = extractFrontmatter(eofClosing);
    expect(res3.frontmatter).toBe('title: Only Meta');
    expect(res3.body).toBe('');

    const bomNoFrontmatter = '\uFEFF# Direct Heading\nParagraph';
    const doc = prepareDocument('persist/bom.md', bomNoFrontmatter);
    expect(doc.frontmatter).toBeNull();
    expect(doc.toc).toHaveLength(1);
    expect(doc.toc[0].text).toBe('Direct Heading');
  });

  it('does not treat unclosed or malformed frontmatter fences as frontmatter', () => {
    const unclosed = '---\ntitle: Unclosed\n# Still body';
    expect(extractFrontmatter(unclosed).frontmatter).toBeNull();

    const extraChars = '---\ntitle: Bad\n---extra\nBody';
    expect(extractFrontmatter(extraChars).frontmatter).toBeNull();
  });

  it('resolves internal persist/ relative links safely, preserves decoded fragments, and blocks unsafe URIs', () => {
    expect(resolvePersistLink('persist/index.md', './characters/alice.md')).toEqual({
      kind: 'internal',
      target: 'persist/characters/alice.md',
    });
    expect(resolvePersistLink('persist/characters/alice.md', '../state.md')).toEqual({
      kind: 'internal',
      target: 'persist/state.md',
    });
    expect(resolvePersistLink('persist/characters/bob.md', './alice.md#%E4%BA%BA%E7%89%A9')).toEqual({
      kind: 'internal',
      target: 'persist/characters/alice.md',
      fragment: '人物',
    });
    expect(resolvePersistLink('persist/characters/bob.md', './alice.md?view=1#%E0%A4%A')).toEqual({
      kind: 'internal',
      target: 'persist/characters/alice.md',
      fragment: '%E0%A4%A',
    });
    expect(resolvePersistLink('persist/index.md', '#%E4%BA%BA%E7%89%A9')).toEqual({
      kind: 'anchor',
      target: '人物',
    });
    expect(resolvePersistLink('persist/index.md', '#%E0%A4%A')).toEqual({
      kind: 'anchor',
      target: '%E0%A4%A',
    });
    expect(resolvePersistLink('persist/index.md', '#chapter-2')).toEqual({
      kind: 'anchor',
      target: 'chapter-2',
    });
    expect(resolvePersistLink('persist/index.md', '//evil.example/persist/a.md')).toEqual({
      kind: 'blocked',
      target: '//evil.example/persist/a.md',
    });
    expect(resolvePersistLink('persist/index.md', '//persist/index.md')).toEqual({
      kind: 'blocked',
      target: '//persist/index.md',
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
  });

  it('sanitizes malicious HTML and preserves internal navigation attributes including fragments', () => {
    const doc = prepareDocument(
      'persist/index.md',
      '# Title\n\nSee [Alice](./characters/alice.md#%E4%BA%BA%E7%89%A9).\n\n<img src=x onerror=alert(1)><script>evil()</script>',
    );
    const html = renderPreparedChunk(doc.chunks[0], {
      currentFilePath: 'persist/index.md',
      headingIds: doc.chunks[0].headingIds,
      sanitizeHtml: sanitize,
    });
    expect(html).toContain('data-ttpr-href="persist/characters/alice.md"');
    expect(html).toContain('data-ttpr-fragment="人物"');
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

  it('preserves full rawText (including frontmatter) in rawChunks and accurate UTF-8 totalBytes', () => {
    const raw = '---\ntitle: 档案\nturn: 3\n---\n# 概要\n正文内容';
    const doc = prepareDocument('persist/profile.md', raw);

    expect(doc.frontmatter).toBe('title: 档案\nturn: 3');
    expect(doc.rawText).toBe(raw);
    expect(doc.totalBytes).toBe(new TextEncoder().encode(raw).length);
    expect(doc.totalBytes).toBeGreaterThan(doc.totalChars);
    expect(doc.rawChunks.map((c) => c.text).join('\n')).toBe(raw);
    expect(doc.rawChunks[0].text).toContain('title: 档案');
    expect(doc.chunks[0].text).not.toContain('title: 档案');
  });

  it('renders GFM task lists as sanitized read-only visual checkbox spans without mutating tokens', () => {
    const md = [
      '- [x] Completed quest',
      '- [ ] Pending quest',
      '',
      '- [x] Loose checked item',
      '',
      '- [ ] Loose unchecked item',
    ].join('\n');
    const doc = prepareDocument('persist/quests.md', md);

    const html1 = renderPreparedChunk(doc.chunks[0], {
      currentFilePath: 'persist/quests.md',
      headingIds: doc.chunks[0].headingIds,
      sanitizeHtml: sanitize,
    });
    const html2 = renderPreparedChunk(doc.chunks[0], {
      currentFilePath: 'persist/quests.md',
      headingIds: doc.chunks[0].headingIds,
      sanitizeHtml: sanitize,
    });

    expect(html1).toBe(html2);
    expect(html1).not.toContain('<input');
    expect(html1.match(/class="ttpr-task-box is-checked"/g)?.length).toBe(2);
    expect(html1.match(/class="ttpr-task-box"/g)?.length).toBe(2);
    expect(html1).toContain('☑');
    expect(html1).toContain('☐');
  });
});

describe('Marked lexer single-source-of-truth headings, fences, slugs, and cross-chunk links', () => {
  it('handles 4-backtick fences, indented headings, Setext headings, blockquote/list headings, and deep headings in sync', () => {
    const md = [
      'Main Setext Title',
      '=================',
      '',
      '   ## Indented **Bold** & `Code` [Ref](./sub.md)',
      '',
      '````markdown',
      '```',
      '# Fake Heading Inside Long Fence',
      '```',
      '````',
      '',
      '> ### Quoted Heading',
      '',
      '- #### Listed Heading',
      '',
      '##### Depth 5 Ignored By TOC',
      '',
      '## Final Heading',
    ].join('\n');

    const doc = prepareDocument('persist/guide.md', md);
    expect(doc.toc.map((h) => ({ level: h.level, text: h.text }))).toEqual([
      { level: 1, text: 'Main Setext Title' },
      { level: 2, text: 'Indented Bold & Code Ref' },
      { level: 3, text: 'Quoted Heading' },
      { level: 4, text: 'Listed Heading' },
      { level: 2, text: 'Final Heading' },
    ]);

    const html = renderPreparedChunk(doc.chunks[0], {
      currentFilePath: 'persist/guide.md',
      headingIds: doc.chunks[0].headingIds,
      sanitizeHtml: sanitize,
    });

    // Every TOC item must match an exact rendered data-ttpr-heading-id in order
    for (const item of doc.toc) {
      expect(html).toContain(`data-ttpr-heading-id="${item.id}"`);
    }
    expect(html).not.toContain('data-ttpr-heading-id="ttpr-h-fake');
    expect(html).toContain('<h5>Depth 5 Ignored By TOC</h5>');
  });

  it('prevents heading slug collisions across duplicate and pre-suffixed headings', () => {
    const md = [
      '# Second',
      '# Second',
      '# Second-2',
      '# Second-2',
      '# Second',
    ].join('\n\n');

    const doc = prepareDocument('persist/slugs.md', md);
    const ids = doc.toc.map((item) => item.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids).toEqual([
      'ttpr-h-second',
      'ttpr-h-second-2',
      'ttpr-h-second-2-2',
      'ttpr-h-second-2-3',
      'ttpr-h-second-3',
    ]);
  });

  it('resolves cross-chunk reference links defined at the bottom of a large multi-chunk document', () => {
    const lines: string[] = [
      '---',
      'title: Chronicle',
      '---',
      '# Opening',
      '',
      'Read [Character Profile][profile-ref] for details.',
      '',
    ];
    for (let i = 1; i <= 450; i++) {
      if (i % 150 === 0) {
        lines.push(`## Milestone ${i}`, '');
      }
      lines.push(`Event log entry number ${i} with chronicle details.`);
    }
    lines.push('', '[profile-ref]: ./characters/hero.md#%E8%83%8C%E6%99%AF');

    const raw = lines.join('\n');
    const doc = prepareDocument('persist/chronicle.md', raw);

    expect(doc.isLarge).toBe(true);
    expect(doc.chunks.length).toBeGreaterThan(1);
    expect(doc.rawChunks.length).toBeGreaterThan(1);
    expect(doc.rawChunks[0].text).toContain('title: Chronicle');
    expect(doc.rawChunks.map((c) => c.text).join('\n')).toBe(raw);

    const chunk0PreparedHtml = renderPreparedChunk(doc.chunks[0], {
      currentFilePath: 'persist/chronicle.md',
      headingIds: doc.chunks[0].headingIds,
      sanitizeHtml: sanitize,
    });
    expect(chunk0PreparedHtml).toContain('data-ttpr-href="persist/characters/hero.md"');
    expect(chunk0PreparedHtml).toContain('data-ttpr-fragment="背景"');

    const chunk0CompatHtml = renderGfmChunk(doc.chunks[0].text, {
      currentFilePath: 'persist/chronicle.md',
      headingIds: doc.chunks[0].headingIds,
      links: doc.links,
      sanitizeHtml: sanitize,
    });
    expect(chunk0CompatHtml).toContain('data-ttpr-href="persist/characters/hero.md"');
    expect(chunk0CompatHtml).toContain('data-ttpr-fragment="背景"');
  });

  it('never splits a single oversized code fence or table across chunks', () => {
    const bigTableRows = Array.from({ length: 300 }, (_, i) => `| Row ${i + 1} | Value ${i + 1} |`);
    const bigFenceLines = Array.from({ length: 280 }, (_, i) => `line_${i + 1} = ${i + 1}`);
    const md = [
      '# Start',
      '',
      '| Key | Value |',
      '| --- | --- |',
      ...bigTableRows,
      '',
      '## Code Section',
      '',
      '```toml',
      ...bigFenceLines,
      '```',
      '',
      '## End',
    ].join('\n');

    const doc = prepareDocument('persist/giant-blocks.md', md);
    expect(doc.isLarge).toBe(true);
    expect(doc.toc.map((t) => t.text)).toEqual(['Start', 'Code Section', 'End']);

    for (const chunk of doc.chunks) {
      const fenceCount = (chunk.text.match(/^```/gm) ?? []).length;
      expect(fenceCount % 2).toBe(0);
      const html = renderPreparedChunk(chunk, {
        currentFilePath: 'persist/giant-blocks.md',
        headingIds: chunk.headingIds,
        sanitizeHtml: sanitize,
      });
      if (chunk.text.includes('| Key | Value |')) {
        expect(html).toContain('class="ttpr-table-wrap"');
        expect(html).toContain('Row 300');
      }
    }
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
    expect(elapsedMs).toBeLessThan(250);
  });

  it('handles a 10,000-line summaries.md smoothly with accurate TOC and fast chunk rendering', () => {
    const sections: string[] = [];
    for (let turn = 1; turn <= 500; turn++) {
      sections.push(
        `## Turn ${turn} Chronicle`,
        '',
        `Narrative summary for turn ${turn} with key events and state transitions.`,
        '- Location updated to courtyard.',
        '- Inventory checked.',
        '```yaml',
        `# Fake fenced heading ${turn}`,
        `turn: ${turn}`,
        '```',
        '',
        ...Array.from({ length: 11 }, (_, k) => `Log line ${k + 1} for turn ${turn}.`),
        '',
      );
    }
    const giantSummaries = sections.join('\n');

    const prepStart = performance.now();
    const doc = prepareDocument('persist/summaries.md', giantSummaries);
    const prepElapsedMs = performance.now() - prepStart;

    expect(doc.isLarge).toBe(true);
    expect(doc.totalLines).toBeGreaterThan(10_000);
    expect(doc.toc).toHaveLength(500);
    expect(doc.toc[0].text).toBe('Turn 1 Chronicle');
    expect(doc.toc[499].text).toBe('Turn 500 Chronicle');
    expect(doc.toc[499].chunkIndex).toBe(doc.chunks.length - 1);
    expect(prepElapsedMs).toBeLessThan(900);

    const renderStart = performance.now();
    const lastChunk = doc.chunks[doc.chunks.length - 1];
    const rendered = renderPreparedChunk(lastChunk, {
      currentFilePath: 'persist/summaries.md',
      headingIds: lastChunk.headingIds,
      sanitizeHtml: sanitize,
    });
    const renderElapsedMs = performance.now() - renderStart;

    expect(rendered).toContain(`data-ttpr-heading-id="${doc.toc[499].id}"`);
    expect(renderElapsedMs).toBeLessThan(150);
  });
});
