"use server";

import { neon } from '@neondatabase/serverless';

const sql = neon(process.env.DATABASE_URL!);

export async function getUrls() {
  try {
    const rows = await sql`
      SELECT id, original_url, short_code, clicks, created_at
      FROM urls
      ORDER BY created_at DESC
    `;
    console.log("Fetched URLs:", rows);
    return rows;
  } catch (error) {
    console.error("DB Error:", error);
    return [];
  }
}
