import { Marked, type Token, type Tokens, type TokensList } from 'marked';
import type { RawChunk, ResolvedLink } from '../contracts';
import { normalizePersistPath } from './manifest-replay';

export type { RawChunk, ResolvedLink } from '../contracts';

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
  tokens?: readonly Token[];
  links?: TokensList['links'];
}

export interface PreparedDocument {
  isMarkdown: boolean;
  language: string;
  frontmatter: string | null;
  rawText: string;
  bodyText: string;
  totalLines: number;
  totalChars: number;
  totalBytes: number;
  isLarge: boolean;
  chunks: MarkdownChunk[];
  rawChunks: readonly RawChunk[];
  toc: TocItem[];
  links?: TokensList['links'];
}

export const LARGE_DOC_LINE_THRESHOLD = 400;
export const LARGE_DOC_CHAR_THRESHOLD = 28_000;
const TARGET_CHUNK_LINES = 220;
const HEADING_SPLIT_MIN_LINES = 140;
const TARGET_CHUNK_CHARS = 24_000;
const HEADING_SPLIT_MIN_CHARS = 14_000;

const UTF8_ENCODER = new TextEncoder();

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

function safeDecodeURIComponent(value: string): string {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

export function extractFrontmatter(raw: string): { frontmatter: string | null; body: string } {
  const withoutBom = raw.startsWith('\uFEFF') ? raw.slice(1) : raw;
  const normalized = withoutBom.replace(/\r\n?/g, '\n');

  const openMatch = normalized.match(/^---[ \t]*\n/);
  if (!openMatch) {
    return { frontmatter: null, body: normalized };
  }

  const rest = normalized.slice(openMatch[0].length);
  const closeMatch = rest.match(/^---[ \t]*(?:\n|$)/m);
  if (!closeMatch || closeMatch.index === undefined) {
    return { frontmatter: null, body: normalized };
  }

  const frontmatter = rest.slice(0, closeMatch.index).trim();
  const body = rest.slice(closeMatch.index + closeMatch[0].length);
  return {
    frontmatter: frontmatter || null,
    body,
  };
}

export function resolvePersistLink(currentFilePath: string, rawHref: string): ResolvedLink {
  const href = (rawHref ?? '').trim();
  if (!href || /[\u0000-\u001f]/.test(href)) {
    return { kind: 'blocked', target: href };
  }
  if (href.startsWith('#')) {
    return { kind: 'anchor', target: safeDecodeURIComponent(href.slice(1)) };
  }
  // Block protocol-relative URLs (e.g. //example.com/... or //persist/...)
  if (href.startsWith('//') || href.startsWith('\\\\')) {
    return { kind: 'blocked', target: href };
  }
  if (/^https?:\/\//i.test(href)) {
    return { kind: 'external', target: href };
  }
  if (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(href)) {
    // Disallow javascript:, data:, file:, etc.
    return { kind: 'blocked', target: href };
  }

  // Split optional #fragment before stripping ?query
  const hashIdx = href.indexOf('#');
  const beforeHash = hashIdx >= 0 ? href.slice(0, hashIdx) : href;
  const rawFragment = hashIdx >= 0 ? href.slice(hashIdx + 1) : '';
  const fragment = rawFragment ? safeDecodeURIComponent(rawFragment) : undefined;

  const queryIdx = beforeHash.indexOf('?');
  const pathPart = queryIdx >= 0 ? beforeHash.slice(0, queryIdx) : beforeHash;
  if (!pathPart) {
    return { kind: 'blocked', target: href };
  }

  const decoded = safeDecodeURIComponent(pathPart);
  if (decoded.startsWith('//') || decoded.startsWith('\\\\')) {
    return { kind: 'blocked', target: href };
  }

  // Resolve relative to current file's directory
  const normalizedCurrent = currentFilePath.replaceAll('\\', '/');
  const baseDir = normalizedCurrent.includes('/')
    ? normalizedCurrent.slice(0, normalizedCurrent.lastIndexOf('/'))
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
  return fragment
    ? { kind: 'internal', target: candidate, fragment }
    : { kind: 'internal', target: candidate };
}

function slugifyHeading(text: string, usedIds: Set<string>): string {
  const base =
    text
      .toLowerCase()
      .replace(/[`*_~[\]()<>!]/g, '')
      .replace(/[^\p{L}\p{N}\s-]/gu, '')
      .trim()
      .replace(/\s+/g, '-')
      .slice(0, 48) || 'section';

  let candidate = `ttpr-h-${base}`;
  if (!usedIds.has(candidate)) {
    usedIds.add(candidate);
    return candidate;
  }

  let suffix = 2;
  while (usedIds.has(`ttpr-h-${base}-${suffix}`)) {
    suffix++;
  }
  candidate = `ttpr-h-${base}-${suffix}`;
  usedIds.add(candidate);
  return candidate;
}

function extractPlainInlineText(tokens: readonly Token[] | undefined, fallback: string): string {
  if (!tokens || tokens.length === 0) {
    return fallback.replace(/\s+/g, ' ').trim();
  }

  let out = '';
  for (const token of tokens) {
    switch (token.type) {
      case 'text': {
        const textTok = token as Tokens.Text;
        if (textTok.tokens && textTok.tokens.length > 0) {
          out += extractPlainInlineText(textTok.tokens, textTok.text);
        } else {
          out += textTok.text;
        }
        break;
      }
      case 'escape':
      case 'codespan': {
        out += (token as Tokens.Escape | Tokens.Codespan).text;
        break;
      }
      case 'strong':
      case 'em':
      case 'del':
      case 'link': {
        const container = token as Tokens.Strong | Tokens.Em | Tokens.Del | Tokens.Link;
        if (container.tokens && container.tokens.length > 0) {
          out += extractPlainInlineText(container.tokens, container.text);
        } else {
          out += container.text;
        }
        break;
      }
      case 'image': {
        const img = token as Tokens.Image;
        if (img.tokens && img.tokens.length > 0) {
          out += extractPlainInlineText(img.tokens, img.text);
        } else {
          out += img.text;
        }
        break;
      }
      case 'br': {
        out += ' ';
        break;
      }
      case 'html': {
        const htmlTok = token as Tokens.HTML | Tokens.Tag;
        out += htmlTok.text.replace(/<[^>]*>/g, '');
        break;
      }
      default: {
        if ('tokens' in token && Array.isArray(token.tokens)) {
          out += extractPlainInlineText(token.tokens, '');
        } else if ('text' in token && typeof token.text === 'string') {
          out += token.text;
        }
        break;
      }
    }
  }

  const cleaned = out.replace(/\s+/g, ' ').trim();
  return cleaned || fallback.replace(/\s+/g, ' ').trim();
}

function countNewlines(text: string, from = 0, to = text.length): number {
  let count = 0;
  for (let i = from; i < to; i++) {
    if (text.charCodeAt(i) === 10) count++;
  }
  return count;
}

interface HeadingWalkContext {
  chunkIndex: number;
  usedIds: Set<string>;
  toc: TocItem[];
  chunkHeadingIds: string[];
  parentRaw: string;
  parentStartLine: number;
  searchOffset: number;
}

function findNestedHeadingLine(ctx: HeadingWalkContext, headingRaw: string): number {
  const nlIdx = headingRaw.indexOf('\n');
  const firstLine = (nlIdx >= 0 ? headingRaw.slice(0, nlIdx) : headingRaw).trim();
  if (!firstLine) return ctx.parentStartLine;
  const foundIdx = ctx.parentRaw.indexOf(firstLine, ctx.searchOffset);
  if (foundIdx < 0) return ctx.parentStartLine;
  ctx.searchOffset = foundIdx + firstLine.length;
  return ctx.parentStartLine + countNewlines(ctx.parentRaw, 0, foundIdx);
}

function collectHeadingsFromBlockToken(
  token: Token,
  ctx: HeadingWalkContext,
  isTopLevel: boolean,
): void {
  if (token.type === 'heading') {
    const heading = token as Tokens.Heading;
    if (heading.depth > 4) return;

    const text = extractPlainInlineText(heading.tokens, heading.text);
    const id = slugifyHeading(text, ctx.usedIds);
    // Keep headingIds in strict 1-to-1 sync with every depth<=4 heading Marked will render
    ctx.chunkHeadingIds.push(id);
    if (text) {
      const line = isTopLevel
        ? ctx.parentStartLine
        : findNestedHeadingLine(ctx, heading.raw ?? heading.text);
      ctx.toc.push({
        id,
        level: heading.depth,
        text,
        line,
        chunkIndex: ctx.chunkIndex,
      });
    }
    return;
  }

  if (token.type === 'blockquote') {
    const bq = token as Tokens.Blockquote;
    for (const child of bq.tokens) {
      collectHeadingsFromBlockToken(child, ctx, false);
    }
    return;
  }

  if (token.type === 'list') {
    const list = token as Tokens.List;
    for (const item of list.items) {
      for (const child of item.tokens) {
        collectHeadingsFromBlockToken(child, ctx, false);
      }
    }
  }
}

function buildRawChunks(normalizedRaw: string, isLarge: boolean): RawChunk[] {
  if (!normalizedRaw) {
    return [{ index: 0, startLine: 1, endLine: 1, text: '' }];
  }
  const rawLines = normalizedRaw.split('\n');
  if (!isLarge || rawLines.length <= TARGET_CHUNK_LINES) {
    return [
      {
        index: 0,
        startLine: 1,
        endLine: rawLines.length,
        text: normalizedRaw,
      },
    ];
  }

  const chunks: RawChunk[] = [];
  for (let start = 0; start < rawLines.length; start += TARGET_CHUNK_LINES) {
    const end = Math.min(rawLines.length, start + TARGET_CHUNK_LINES);
    chunks.push({
      index: chunks.length,
      startLine: start + 1,
      endLine: end,
      text: rawLines.slice(start, end).join('\n'),
    });
  }
  return chunks;
}

/**
 * Prepare a document for progressive rendering using Marked's lexer as the single source of truth
 * for Markdown structure, TOC extraction, unique heading IDs, and syntax-safe block chunking.
 */
export function prepareDocument(path: string, rawText: string): PreparedDocument {
  const isMd = isMarkdownPath(path);
  const language = isMd ? 'markdown' : detectLanguageFromPath(path);
  const normalizedRaw = rawText.replace(/\r\n?/g, '\n');
  const totalBytes = UTF8_ENCODER.encode(rawText).length;
  const totalChars = rawText.length;
  const totalLines = rawText.length === 0 ? 0 : countNewlines(normalizedRaw) + 1;
  const isLarge = totalLines > LARGE_DOC_LINE_THRESHOLD || totalChars > LARGE_DOC_CHAR_THRESHOLD;

  const { frontmatter, body } = isMd
    ? extractFrontmatter(rawText)
    : { frontmatter: null, body: normalizedRaw };

  const rawChunks = buildRawChunks(normalizedRaw, isLarge);

  if (!isMd) {
    const bodyLines = body.split('\n');
    const chunks: MarkdownChunk[] = [];
    if (!isLarge || bodyLines.length <= TARGET_CHUNK_LINES) {
      chunks.push({
        index: 0,
        startLine: 1,
        endLine: bodyLines.length,
        text: body,
        headingIds: [],
      });
    } else {
      for (let start = 0; start < bodyLines.length; start += TARGET_CHUNK_LINES) {
        const end = Math.min(bodyLines.length, start + TARGET_CHUNK_LINES);
        chunks.push({
          index: chunks.length,
          startLine: start + 1,
          endLine: end,
          text: bodyLines.slice(start, end).join('\n'),
          headingIds: [],
        });
      }
    }

    return {
      isMarkdown: false,
      language,
      frontmatter: null,
      rawText,
      bodyText: body,
      totalLines,
      totalChars,
      totalBytes,
      isLarge,
      chunks,
      rawChunks,
      toc: [],
    };
  }

  // Markdown single source of truth via Marked lexer
  const lexer = new Marked({ gfm: true, breaks: true });
  const tokensList = lexer.lexer(body);
  const docLinks = tokensList.links;

  const usedIds = new Set<string>();
  const toc: TocItem[] = [];
  const chunks: MarkdownChunk[] = [];
  const bodyLineCount = body.length === 0 ? 1 : countNewlines(body) + 1;

  if (!isLarge) {
    const chunkHeadingIds: string[] = [];
    let bodyCursor = 0;
    let currentLine = 1;

    for (const token of tokensList) {
      const raw = token.raw ?? '';
      let tokenStartLine = currentLine;
      if (raw) {
        if (body.startsWith(raw, bodyCursor)) {
          bodyCursor += raw.length;
          currentLine += countNewlines(raw);
        } else {
          const foundIdx = body.indexOf(raw, bodyCursor);
          if (foundIdx >= bodyCursor) {
            currentLine += countNewlines(body, bodyCursor, foundIdx);
            tokenStartLine = currentLine;
            bodyCursor = foundIdx + raw.length;
            currentLine += countNewlines(raw);
          } else {
            currentLine += countNewlines(raw);
          }
        }
      }

      collectHeadingsFromBlockToken(
        token,
        {
          chunkIndex: 0,
          usedIds,
          toc,
          chunkHeadingIds,
          parentRaw: raw,
          parentStartLine: tokenStartLine,
          searchOffset: 0,
        },
        true,
      );
    }

    chunks.push({
      index: 0,
      startLine: 1,
      endLine: bodyLineCount,
      text: body,
      headingIds: chunkHeadingIds,
      tokens: [...tokensList],
      links: docLinks,
    });

    return {
      isMarkdown: true,
      language,
      frontmatter,
      rawText,
      bodyText: body,
      totalLines,
      totalChars,
      totalBytes,
      isLarge: false,
      chunks,
      rawChunks,
      toc,
      links: docLinks,
    };
  }

  // Large Markdown path: chunk strictly at top-level block token boundaries
  let currentTokens: Token[] = [];
  let currentHeadingIds: string[] = [];
  let chunkStartLine = 1;
  let chunkEndLine = 1;
  let accumChars = 0;
  let bodyCursor = 0;
  let currentLine = 1;

  const flushChunk = () => {
    if (currentTokens.length === 0) return;
    let chunkText = '';
    for (const tok of currentTokens) {
      chunkText += tok.raw ?? '';
    }
    chunks.push({
      index: chunks.length,
      startLine: chunkStartLine,
      endLine: Math.max(chunkStartLine, chunkEndLine),
      text: chunkText,
      headingIds: currentHeadingIds,
      tokens: currentTokens,
      links: docLinks,
    });
    currentTokens = [];
    currentHeadingIds = [];
    accumChars = 0;
  };

  for (const token of tokensList) {
    const raw = token.raw ?? '';
    let tokenStartLine = currentLine;
    let tokenNewlines = 0;

    if (raw) {
      tokenNewlines = countNewlines(raw);
      if (body.startsWith(raw, bodyCursor)) {
        bodyCursor += raw.length;
        currentLine += tokenNewlines;
      } else {
        const foundIdx = body.indexOf(raw, bodyCursor);
        if (foundIdx >= bodyCursor) {
          currentLine += countNewlines(body, bodyCursor, foundIdx);
          tokenStartLine = currentLine;
          bodyCursor = foundIdx + raw.length;
          currentLine += tokenNewlines;
        } else {
          currentLine += tokenNewlines;
        }
      }
    }

    const tokenEndLine = raw.endsWith('\n')
      ? Math.max(tokenStartLine, currentLine - 1)
      : currentLine;

    if (currentTokens.length > 0) {
      const accumLines = Math.max(1, tokenStartLine - chunkStartLine);
      if (
        token.type === 'heading' &&
        (accumLines >= HEADING_SPLIT_MIN_LINES || accumChars >= HEADING_SPLIT_MIN_CHARS)
      ) {
        flushChunk();
      } else if (
        token.type !== 'space' &&
        (accumLines >= TARGET_CHUNK_LINES || accumChars >= TARGET_CHUNK_CHARS)
      ) {
        flushChunk();
      }
    }

    if (currentTokens.length === 0) {
      chunkStartLine = tokenStartLine;
      chunkEndLine = tokenEndLine;
    } else if (tokenEndLine > chunkEndLine) {
      chunkEndLine = tokenEndLine;
    }

    currentTokens.push(token);
    accumChars += raw.length;

    collectHeadingsFromBlockToken(
      token,
      {
        chunkIndex: chunks.length,
        usedIds,
        toc,
        chunkHeadingIds: currentHeadingIds,
        parentRaw: raw,
        parentStartLine: tokenStartLine,
        searchOffset: 0,
      },
      true,
    );
  }

  flushChunk();

  if (chunks.length === 0) {
    chunks.push({
      index: 0,
      startLine: 1,
      endLine: bodyLineCount,
      text: body,
      headingIds: [],
      tokens: [],
      links: docLinks,
    });
  }

  return {
    isMarkdown: true,
    language,
    frontmatter,
    rawText,
    bodyText: body,
    totalLines,
    totalChars,
    totalBytes,
    isLarge: true,
    chunks,
    rawChunks,
    toc,
    links: docLinks,
  };
}

export interface RenderMarkdownOptions {
  currentFilePath: string;
  headingIds?: readonly string[];
  sanitizeHtml: (html: string) => string;
  highlightCode?: (code: string, language?: string) => string | null;
  links?: TokensList['links'];
}

function escapeHtml(text: string): string {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function renderTaskBoxSpan(checked: boolean): string {
  return checked
    ? '<span class="ttpr-task-box is-checked" aria-hidden="true">☑</span>'
    : '<span class="ttpr-task-box" aria-hidden="true">☐</span>';
}

function createConfiguredMarked(
  options: RenderMarkdownOptions,
  headingIds: readonly string[],
): Marked {
  let headingCursor = 0;

  const marked = new Marked({
    gfm: true,
    breaks: true,
  });

  marked.use({
    renderer: {
      heading({ tokens, depth }: Tokens.Heading): string {
        const inner = this.parser.parseInline(tokens);
        const headingId = depth <= 4 ? headingIds[headingCursor++] : undefined;
        const idAttr = headingId
          ? ` id="${escapeHtml(headingId)}" data-ttpr-heading-id="${escapeHtml(headingId)}"`
          : '';
        return `<h${depth}${idAttr}>${inner}</h${depth}>\n`;
      },
      link({ href, title, tokens }: Tokens.Link): string {
        const inner = this.parser.parseInline(tokens);
        const resolved = resolvePersistLink(options.currentFilePath, href ?? '');
        const titleAttr = title ? ` title="${escapeHtml(title)}"` : '';

        if (resolved.kind === 'internal') {
          const fragAttr = resolved.fragment
            ? ` data-ttpr-fragment="${escapeHtml(resolved.fragment)}"`
            : '';
          return `<a href="#ttpr-nav" class="ttpr-internal-link" data-ttpr-href="${escapeHtml(resolved.target)}"${fragAttr}${titleAttr}>${inner}</a>`;
        }
        if (resolved.kind === 'anchor') {
          return `<a href="#${escapeHtml(resolved.target)}" class="ttpr-anchor-link"${titleAttr}>${inner}</a>`;
        }
        if (resolved.kind === 'external') {
          return `<a href="${escapeHtml(resolved.target)}" target="_blank" rel="noopener noreferrer"${titleAttr}>${inner}</a>`;
        }
        return `<span class="ttpr-blocked-link"${titleAttr}>${inner}</span>`;
      },
      checkbox({ checked }: Tokens.Checkbox): string {
        return renderTaskBoxSpan(!!checked);
      },
      listitem(item: Tokens.ListItem): string {
        if (!item.task) {
          return `<li>${this.parser.parse(item.tokens, !!item.loose)}</li>\n`;
        }

        const box = renderTaskBoxSpan(!!item.checked);
        let itemBody = '';

        // Never mutate item.tokens in place so pre-lexed chunks remain safely reusable across renders
        if (item.loose) {
          const first = item.tokens[0];
          if (first && first.type === 'paragraph') {
            const para = first as Tokens.Paragraph;
            itemBody += `<p>${box} ${this.parser.parseInline(para.tokens)}</p>\n`;
            if (item.tokens.length > 1) {
              itemBody += this.parser.parse(item.tokens.slice(1), true);
            }
          } else if (first && first.type === 'text') {
            let idx = 0;
            let textBody = '';
            while (idx < item.tokens.length && item.tokens[idx].type === 'text') {
              const rendered = this.text(item.tokens[idx] as Tokens.Text);
              textBody = idx === 0 ? rendered : `${textBody}\n${rendered}`;
              idx++;
            }
            itemBody += `<p>${box} ${textBody}</p>\n`;
            if (idx < item.tokens.length) {
              itemBody += this.parser.parse(item.tokens.slice(idx), true);
            }
          } else {
            itemBody += `${box} ${this.parser.parse(item.tokens, true)}`;
          }
        } else {
          itemBody += `${box} ${this.parser.parse(item.tokens, false)}`;
        }

        return `<li class="ttpr-task-item">${itemBody}</li>\n`;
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

  return marked;
}

export function renderPreparedChunk(
  chunk: MarkdownChunk,
  options: RenderMarkdownOptions,
): string {
  const headingIds = options.headingIds ?? chunk.headingIds;
  if (chunk.tokens) {
    const marked = createConfiguredMarked(options, headingIds);
    const rawHtml = marked.parser([...chunk.tokens]);
    return options.sanitizeHtml(typeof rawHtml === 'string' ? rawHtml : '');
  }
  return renderGfmChunk(chunk.text, {
    ...options,
    headingIds,
    links: options.links ?? chunk.links,
  });
}

export function renderGfmChunk(chunkText: string, options: RenderMarkdownOptions): string {
  const headingIds = options.headingIds ?? [];
  const marked = createConfiguredMarked(options, headingIds);

  if (options.links && Object.keys(options.links).length > 0) {
    const lexer = new marked.Lexer(marked.defaults);
    Object.assign(lexer.tokens.links, options.links);
    const tokens = lexer.lex(chunkText);
    const rawHtml = marked.parser(tokens);
    return options.sanitizeHtml(typeof rawHtml === 'string' ? rawHtml : '');
  }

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
