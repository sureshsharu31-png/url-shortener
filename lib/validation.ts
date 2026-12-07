// Server-side input rules. Browser checks can be bypassed, so these are the real ones.

const SLUG_PATTERN = /^[A-Za-z0-9_-]{3,32}$/;
const RESERVED_SLUGS = new Set(['dashboard', 'api', '_next']);
const MAX_URL_LENGTH = 2048;

/** Returns a normalised http(s) URL, or null if the input is not acceptable. */
export function parseUrl(input: unknown): string | null {
  if (typeof input !== 'string' || input.length > MAX_URL_LENGTH) return null;
  try {
    const url = new URL(input.trim());
    return url.protocol === 'http:' || url.protocol === 'https:' ? url.href : null;
  } catch {
    return null;
  }
}

/** Returns an error message for a bad custom slug, or null if it is fine. */
export function slugError(slug: string): string | null {
  if (!SLUG_PATTERN.test(slug)) {
    return 'Use 3-32 letters, numbers, hyphens or underscores.';
  }
  if (RESERVED_SLUGS.has(slug.toLowerCase())) return 'That slug is reserved.';
  return null;
}
