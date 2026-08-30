"use server";

import { neon } from '@neondatabase/serverless';

const sql = neon(process.env.DATABASE_URL!);

export async function deleteUrl(id: number) {
  await sql`DELETE FROM urls WHERE id = ${id}`;
}

