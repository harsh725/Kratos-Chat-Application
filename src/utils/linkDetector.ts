/**
 * URL detection and text segmentation for rich message rendering.
 */

const URL_REGEX = /https?:\/\/(?:[-\w.]|(?:%[\da-fA-F]{2}))+[^\s]*/g;

export interface TextSegment {
  type: 'text' | 'link';
  content: string;
}

/**
 * Split message text into text and link segments for rich rendering.
 */
export function parseTextWithLinks(text: string): TextSegment[] {
  const segments: TextSegment[] = [];
  let lastIndex = 0;

  const matches = text.matchAll(URL_REGEX);
  for (const match of matches) {
    const start = match.index ?? 0;
    if (start > lastIndex) {
      segments.push({ type: 'text', content: text.slice(lastIndex, start) });
    }
    segments.push({ type: 'link', content: match[0] });
    lastIndex = start + match[0].length;
  }

  if (lastIndex < text.length) {
    segments.push({ type: 'text', content: text.slice(lastIndex) });
  }

  return segments.length > 0 ? segments : [{ type: 'text', content: text }];
}

/**
 * Check if a string contains any URLs.
 */
export function containsLink(text: string): boolean {
  return URL_REGEX.test(text);
}

/**
 * Extract the first URL from text.
 */
export function extractFirstLink(text: string): string | null {
  const match = text.match(URL_REGEX);
  return match ? match[0] : null;
}

/**
 * Get a display-friendly version of a URL (strip protocol, trailing slash).
 */
export function formatUrl(url: string): string {
  return url
    .replace(/^https?:\/\//, '')
    .replace(/^www\./, '')
    .replace(/\/$/, '');
}
