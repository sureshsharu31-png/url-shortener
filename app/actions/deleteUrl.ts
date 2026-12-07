'use server';

import { headers } from 'next/headers';
import { isAdmin } from '@/lib/auth';
import { sql } from '@/lib/db';

export async function deleteUrl(id: number): Promise<void> {
  if (!isAdmin((await headers()).get('authorization'))) throw new Error('Unauthorized');
  if (!Number.isInteger(id) || id < 1) throw new Error('Invalid id');
  await sql`DELETE FROM urls WHERE id = ${id}`;
}
