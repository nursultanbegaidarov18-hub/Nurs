import raw from '../public/captions.json';

export type Caption = {text: string; startMs: number; endMs: number};
export const captions: Caption[] = raw as Caption[];

const norm = (s: string) =>
  s
    .toLocaleLowerCase('kk')
    .replace(/[«»"“”„.,!?;:()—–-]/g, '')
    .trim();

/**
 * Finds the start time (ms) of the first word matching `pattern` at or after `afterMs`.
 * All scene / keyword cues are derived from the real word timings in captions.json.
 */
export const cueMs = (pattern: RegExp | string, afterMs = 0): number => {
  const re = typeof pattern === 'string' ? new RegExp(`^${pattern}`) : pattern;
  const hit = captions.find((c) => c.startMs >= afterMs && re.test(norm(c.text)));
  if (!hit) {
    throw new Error(`Cue not found: ${pattern} after ${afterMs}ms`);
  }
  return hit.startMs;
};

export type Page = {startMs: number; endMs: number; words: Caption[]};

const MAX_CHARS_PER_LINE = 26;
const MAX_LINES = 2;

/** Groups words into caption pages of at most two lines, breaking on sentence ends and pauses. */
export const buildPages = (words: Caption[]): Page[] => {
  const pages: Page[] = [];
  let cur: Caption[] = [];
  let lines = 1;
  let lineLen = 0;
  const flush = () => {
    if (cur.length) {
      pages.push({startMs: cur[0].startMs, endMs: cur[cur.length - 1].endMs, words: cur});
    }
    cur = [];
    lines = 1;
    lineLen = 0;
  };
  words.forEach((w, i) => {
    const prev = words[i - 1];
    const gap = prev ? w.startMs - prev.endMs : 0;
    if (cur.length && gap > 650) flush();
    const len = w.text.length + (lineLen ? 1 : 0);
    if (lineLen + len > MAX_CHARS_PER_LINE && lineLen > 0) {
      if (lines >= MAX_LINES) {
        flush();
      } else {
        lines++;
        lineLen = 0;
      }
    }
    cur.push(w);
    lineLen += w.text.length + (lineLen ? 1 : 0);
    if (/[.!?…]$/.test(w.text)) flush();
  });
  flush();
  return pages;
};

export const isKeyword = (text: string, keywords: string[]) => {
  const n = norm(text);
  return keywords.some((k) => n.startsWith(norm(k)));
};
