"use server";

import { neon } from '@neondatabase/serverless';
import { nanoid } from 'nanoid';

const sql = neon(process.env.DATABASE_URL!);

export async function shortenUrl(originalUrl: string, customSlug?: string) {
  const shortCode = customSlug && customSlug.trim() !== '' 
    ? customSlug.trim() 
    : nanoid(6);

  // Check if custom slug is already taken
  const existing = await sql`SELECT id FROM urls WHERE short_code = ${shortCode}`;
  if (existing.length > 0) {
    throw new Error('This custom slug is already taken');
  }

  await sql`
    INSERT INTO urls (original_url, short_code)
    VALUES (${originalUrl}, ${shortCode})
  `;
  return shortCode;
}
