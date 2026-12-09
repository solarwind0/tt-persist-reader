import { Marked, type Tokens } from 'marked';
import { normalizePersistPath } from './manifest-replay';

export interface TocItem {
  id: string;
  level: number;
  text: string;
  line: number; // 1-based line in body
  chunkIndex: number;
}

export interface MarkdownChunk {
  index: number;
  startLine: number; // 1-based line in body
  endLine: number;
  text: string;
  headingIds: string[];
}

export interface PreparedDocument {
  isMarkdown: boolean;
  language: string;
  frontmatter: string | null;
  bodyText: string;
  totalLines: number;
  totalChars: number;
  isLarge: boolean;
  chunks: MarkdownChunk[];
  toc: TocItem[];
}

export interface ResolvedLink {
  kind: 'internal' | 'anchor' | 'external' | 'blocked';
  target: string;
}

export const LARGE_DOC_LINE_THRESHOLD = 400;
export const LARGE_DOC_CHAR_THRESHOLD = 28_000;
const TARGET_CHUNK_LINES = 220;
const MAX_CHUNK_LINES = 360;

const CODE_EXTENSIONS: Record<string, string> = {
  json: 'json',
  jsonl: 'json',
  yaml: 'yaml',
  yml: 'yaml',
  toml: 'ini',
  xml: 'xml',
  html: 'html',
  css: 'css',
  js: 'javascript',
  mjs: 'javascript',
  ts: 'typescript',
  py: 'python',
  sh: 'bash',
  sql: 'sql',
  csv: 'plaintext',
  txt: 'plaintext',
  log: 'plaintext',
};

export function isMarkdownPath(path: string): boolean {
  const lower = path.toLowerCase();
  return lower.endsWith('.md') || lower.endsWith('.markdown') || lower.endsWith('.mdx');
}

export function detectLanguageFromPath(path: string): string {
  const idx = path.lastIndexOf('.');
  if (idx < 0) return 'plaintext';
  const ext = path.slice(idx + 1).toLowerCase();
  return CODE_EXTENSIONS[ext] ?? 'plaintext';
}

export function extractFrontmatter(raw: string): { frontmatter: string | null; body: string } {
  const normalized = raw.replace(/\r\n/g, '\n');
  if (!normalized.startsWith('---\n')) {
    return { frontmatter: null, body: normalized };
  }
  const endIdx = normalized.indexOf('\n---', 4);
  if (endIdx < 0) {
    return { frontmatter: null, body: normalized };
  }
  const afterFence = normalized.slice(endIdx + 4);
  if (afterFence.length > 0 && !afterFence.startsWith('\n')) {
    return { frontmatter: null, body: normalized };
  }
  const frontmatter = normalized.slice(4, endIdx).trim();
  const body = afterFence.startsWith('\n') ? afterFence.slice(1) : afterFence;
  return {
    frontmatter: frontmatter || null,
    body,
  };
}

export function resolvePersistLink(currentFilePath: string, rawHref: string): ResolvedLink {
  const href = (rawHref ?? '').trim();
  if (!href) {
    return { kind: 'blocked', target: '' };
  }
  if (href.startsWith('#')) {
    return { kind: 'anchor', target: href.slice(1) };
  }
  if (/^https?:\/\//i.test(href)) {
    return { kind: 'external', target: href };
  }
  if (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(href)) {
    // Disallow javascript:, data:, file:, etc.
    return { kind: 'blocked', target: href };
  }

  // Strip query/hash from relative file path
  const withoutHash = href.split('#')[0]?.split('?')[0] ?? '';
  if (!withoutHash) {
    return { kind: 'blocked', target: href };
  }

  let decoded = withoutHash;
  try {
    decoded = decodeURIComponent(withoutHash);
  } catch {
    // Keep raw if invalid percent-encoding
  }

  // Resolve relative to current file's directory
  const baseDir = currentFilePath.includes('/')
    ? currentFilePath.slice(0, currentFilePath.lastIndexOf('/'))
    : 'persist';

  const combined = decoded.startsWith('/')
    ? decoded.slice(1)
    : decoded.startsWith('persist/')
      ? decoded
      : `${baseDir}/${decoded}`;

  const rawParts = combined.replaceAll('\\', '/').split('/');
  const resolved: string[] = [];
  for (const part of rawParts) {
    if (!part || part === '.') continue;
    if (part === '..') {
      if (resolved.length <= 1) {
        // Attempted to escape persist/
        return { kind: 'blocked', target: href };
      }
      resolved.pop();
    } else {
      resolved.push(part);
    }
  }

  const candidate = normalizePersistPath(resolved.join('/'));
  if (!candidate) {
    return { kind: 'blocked', target: href };
  }
  return { kind: 'internal', target: candidate };
}

function slugifyHeading(text: string, counts: Map<string, number>): string {
  const base =
    text
      .toLowerCase()
      .replace(/[`*_~[\]()<>!]/g, '')
      .replace(/[^\p{L}\p{N}\s-]/gu, '')
      .trim()
      .replace(/\s+/g, '-')
      .slice(0, 48) || 'section';
  const prev = counts.get(base) ?? 0;
  counts.set(base, prev + 1);
  return prev === 0 ? `ttpr-h-${base}` : `ttpr-h-${base}-${prev + 1}`;
}

/**
 * Split a Markdown document cleanly into progressive-rendering chunks and extract TOC in a single O(N) pass.
 * Respects fenced code blocks so neither TOC extraction nor chunk boundaries ever split inside ``` blocks.
 */
export function prepareDocument(path: string, rawText: string): PreparedDocument {
  const isMd = isMarkdownPath(path);
  const language = isMd ? 'markdown' : detectLanguageFromPath(path);
  const { frontmatter, body } = isMd
    ? extractFrontmatter(rawText)
    : { frontmatter: null, body: rawText.replace(/\r\n/g, '\n') };

  const lines = body.split('\n');
  const totalLines = lines.length;
  const totalChars = body.length;
  const isLarge = totalLines > LARGE_DOC_LINE_THRESHOLD || totalChars > LARGE_DOC_CHAR_THRESHOLD;

  const slugCounts = new Map<string, number>();
  const toc: TocItem[] = [];
  const chunks: MarkdownChunk[] = [];

  if (!isLarge) {
    // Fast single-chunk path; still extract TOC for Markdown
    if (isMd) {
      let inFence = false;
      let fenceChar = '';
      for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        const fenceMatch = line.match(/^\s*(`{3,}|~{3,})/);
        if (fenceMatch) {
          const marker = fenceMatch[1][0];
          if (!inFence) {
            inFence = true;
            fenceChar = marker;
          } else if (marker === fenceChar) {
            inFence = false;
            fenceChar = '';
          }
          continue;
        }
        if (inFence) continue;
        const headingMatch = line.match(/^(#{1,4})\s+(.+?)\s*#*\s*$/);
        if (headingMatch) {
          const level = headingMatch[1].length;
          const text = headingMatch[2].trim();
          if (text) {
            toc.push({
              id: slugifyHeading(text, slugCounts),
              level,
              text,
              line: i + 1,
              chunkIndex: 0,
            });
          }
        }
      }
    }

    chunks.push({
      index: 0,
      startLine: 1,
      endLine: totalLines,
      text: body,
      headingIds: toc.map((h) => h.id),
    });

    return {
      isMarkdown: isMd,
      language,
      frontmatter,
      bodyText: body,
      totalLines,
      totalChars,
      isLarge: false,
      chunks,
      toc,
    };
  }

  // Large document path: single-pass chunking + TOC extraction
  let chunkStart = 0;
  let currentChunkHeadingIds: string[] = [];
  let inFence = false;
  let fenceChar = '';

  const flushChunk = (endExclusive: number) => {
    if (endExclusive <= chunkStart) return;
    const chunkIndex = chunks.length;
    chunks.push({
      index: chunkIndex,
      startLine: chunkStart + 1,
      endLine: endExclusive,
      text: lines.slice(chunkStart, endExclusive).join('\n'),
      headingIds: currentChunkHeadingIds,
    });
    currentChunkHeadingIds = [];
    chunkStart = endExclusive;
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const fenceMatch = line.match(/^\s*(`{3,}|~{3,})/);
    if (fenceMatch) {
      const marker = fenceMatch[1][0];
      if (!inFence) {
        inFence = true;
        fenceChar = marker;
      } else if (marker === fenceChar) {
        inFence = false;
        fenceChar = '';
      }
      continue;
    }

    const linesInCurrent = i - chunkStart;

    if (!inFence && isMd) {
      const headingMatch = line.match(/^(#{1,4})\s+(.+?)\s*#*\s*$/);
      if (headingMatch) {
        // Prefer splitting right BEFORE a heading once chunk has accumulated enough lines
        if (linesInCurrent >= Math.floor(TARGET_CHUNK_LINES * 0.65)) {
          flushChunk(i);
        }
        const level = headingMatch[1].length;
        const text = headingMatch[2].trim();
        if (text) {
          const id = slugifyHeading(text, slugCounts);
          toc.push({
            id,
            level,
            text,
            line: i + 1,
            chunkIndex: chunks.length,
          });
          currentChunkHeadingIds.push(id);
        }
        continue;
      }

      // Split on blank line if chunk exceeded target lines
      if (linesInCurrent >= TARGET_CHUNK_LINES && line.trim() === '') {
        flushChunk(i + 1);
        continue;
      }
    } else if (!inFence && !isMd && linesInCurrent >= TARGET_CHUNK_LINES) {
      flushChunk(i);
      continue;
    }

    // Hard safety cap so even a giant text block without blank lines stays bounded
    if (!inFence && linesInCurrent >= MAX_CHUNK_LINES) {
      flushChunk(i);
    }
  }

  flushChunk(lines.length);

  return {
    isMarkdown: isMd,
    language,
    frontmatter,
    bodyText: body,
    totalLines,
    totalChars,
    isLarge: true,
    chunks,
    toc,
  };
}

export interface RenderMarkdownOptions {
  currentFilePath: string;
  headingIds: readonly string[];
  sanitizeHtml: (html: string) => string;
  highlightCode?: (code: string, language?: string) => string | null;
}

function escapeHtml(text: string): string {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function renderGfmChunk(chunkText: string, options: RenderMarkdownOptions): string {
  let headingCursor = 0;

  const marked = new Marked({
    gfm: true,
    breaks: true,
  });

  marked.use({
    renderer: {
      heading({ tokens, depth }: Tokens.Heading): string {
        const inner = this.parser.parseInline(tokens);
        const headingId = depth <= 4 ? options.headingIds[headingCursor++] : undefined;
        const idAttr = headingId ? ` id="${escapeHtml(headingId)}" data-ttpr-heading-id="${escapeHtml(headingId)}"` : '';
        return `<h${depth}${idAttr}>${inner}</h${depth}>\n`;
      },
      link({ href, title, tokens }: Tokens.Link): string {
        const inner = this.parser.parseInline(tokens);
        const resolved = resolvePersistLink(options.currentFilePath, href ?? '');
        const titleAttr = title ? ` title="${escapeHtml(title)}"` : '';

        if (resolved.kind === 'internal') {
          return `<a href="#ttpr-nav" class="ttpr-internal-link" data-ttpr-href="${escapeHtml(resolved.target)}"${titleAttr}>${inner}</a>`;
        }
        if (resolved.kind === 'anchor') {
          return `<a href="#${escapeHtml(resolved.target)}" class="ttpr-anchor-link"${titleAttr}>${inner}</a>`;
        }
        if (resolved.kind === 'external') {
          return `<a href="${escapeHtml(resolved.target)}" target="_blank" rel="noopener noreferrer"${titleAttr}>${inner}</a>`;
        }
        return `<span class="ttpr-blocked-link"${titleAttr}>${inner}</span>`;
      },
      code({ text, lang }: Tokens.Code): string {
        const cleanLang = (lang ?? '').trim().split(/\s+/)[0] ?? '';
        const highlighted = options.highlightCode?.(text, cleanLang);
        const langClass = cleanLang ? ` class="language-${escapeHtml(cleanLang)} hljs"` : ' class="hljs"';
        const body = highlighted ?? escapeHtml(text);
        return `<pre class="ttpr-code-block"><code${langClass}>${body}</code></pre>\n`;
      },
      table(token: Tokens.Table): string {
        // Wrap tables so wide Markdown tables scroll horizontally instead of breaking layout
        const headerCells = token.header
          .map((cell, i) => {
            const align = token.align[i] ? ` style="text-align:${token.align[i]}"` : '';
            return `<th${align}>${this.parser.parseInline(cell.tokens)}</th>`;
          })
          .join('');
        const bodyRows = token.rows
          .map((row) => {
            const cells = row
              .map((cell, i) => {
                const align = token.align[i] ? ` style="text-align:${token.align[i]}"` : '';
                return `<td${align}>${this.parser.parseInline(cell.tokens)}</td>`;
              })
              .join('');
            return `<tr>${cells}</tr>`;
          })
          .join('\n');
        return `<div class="ttpr-table-wrap"><table><thead><tr>${headerCells}</tr></thead><tbody>${bodyRows}</tbody></table></div>\n`;
      },
    },
  });

  const rawHtml = marked.parse(chunkText, { async: false });
  return options.sanitizeHtml(typeof rawHtml === 'string' ? rawHtml : '');
}

export function renderPlainCodeChunk(
  chunkText: string,
  language: string,
  sanitizeHtml: (html: string) => string,
  highlightCode?: (code: string, language?: string) => string | null,
): string {
  const highlighted = highlightCode?.(chunkText, language);
  const body = highlighted ?? escapeHtml(chunkText);
  const langClass = language ? ` class="language-${escapeHtml(language)} hljs"` : ' class="hljs"';
  return sanitizeHtml(`<pre class="ttpr-code-block ttpr-plain-file"><code${langClass}>${body}</code></pre>`);
}
