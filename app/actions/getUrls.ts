'use server';

import { headers } from 'next/headers';
import { isAdmin } from '@/lib/auth';
import { sql } from '@/lib/db';

export type UrlRow = {
  id: number;
  original_url: string;
  short_code: string;
  clicks: number;
};

export async function getUrls(): Promise<UrlRow[]> {
  if (!isAdmin((await headers()).get('authorization'))) throw new Error('Unauthorized');
  const rows = await sql`
    SELECT id, original_url, short_code, clicks
    FROM urls
    ORDER BY created_at DESC
    LIMIT 100
  `;
  return rows as UrlRow[];
}
