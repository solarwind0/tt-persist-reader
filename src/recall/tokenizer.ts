const stopWords = new Set(['的', '了', '着', '啊', '吗', '呢']);
let segmenter: Intl.Segmenter | undefined;

export function tokenizeChineseText(text: string): string[] {
  const normalized = text.normalize('NFKC').toLowerCase();
  const tokens: string[] = [];
  const add = (word: string) => {
    if (!stopWords.has(word) && /[\p{L}\p{N}]/u.test(word)) tokens.push('w:' + word);
  };
  if (typeof Intl.Segmenter === 'function') {
    segmenter ??= new Intl.Segmenter('zh-CN', { granularity: 'word' });
    for (const part of segmenter.segment(normalized)) {
      if (part.isWordLike) add(part.segment);
    }
  } else {
    for (const [word] of normalized.matchAll(/\p{Script=Han}|[\p{L}\p{N}]+?(?=\p{Script=Han}|[^\p{L}\p{N}]|$)/gu)) add(word);
  }
  for (const [run] of normalized.matchAll(/\p{Script=Han}{2,}/gu)) {
    const chars = Array.from(run);
    for (let i = 1; i < chars.length; i++) tokens.push('g:' + chars[i - 1] + chars[i]);
  }
  return tokens;
}
