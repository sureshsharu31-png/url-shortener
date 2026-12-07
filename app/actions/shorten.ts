'use server';

import { nanoid } from 'nanoid';
import { sql } from '@/lib/db';
import { parseUrl, slugError } from '@/lib/validation';

export type ShortenResult =
  | { ok: true; shortCode: string }
  | { ok: false; error: string };

// Errors are returned, not thrown: Next.js hides thrown messages in production.
export async function shortenUrl(originalUrl: string, customSlug?: string): Promise<ShortenResult> {
  const url = parseUrl(originalUrl);
  if (!url) return { ok: false, error: 'Enter a valid http or https URL.' };

  const slug = typeof customSlug === 'string' ? customSlug.trim() : '';
  if (slug) {
    const error = slugError(slug);
    if (error) return { ok: false, error };
  }

  try {
    // The UNIQUE constraint decides ownership, so two requests cannot both win.
    const attempts = slug ? 1 : 3;
    for (let i = 0; i < attempts; i++) {
      const shortCode = slug || nanoid(6);
      const rows = await sql`
        INSERT INTO urls (original_url, short_code)
        VALUES (${url}, ${shortCode})
        ON CONFLICT (short_code) DO NOTHING
        RETURNING short_code
      `;
      if (rows.length > 0) return { ok: true, shortCode };
    }
    return {
      ok: false,
      error: slug ? 'This custom slug is already taken.' : 'Please try again.',
    };
  } catch (error) {
    console.error('Failed to create short URL', error);
    return { ok: false, error: 'Something went wrong. Please try again.' };
  }
}
