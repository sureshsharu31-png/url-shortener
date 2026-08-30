import { NextRequest, NextResponse } from 'next/server';
import { sql } from '@/lib/db';

export async function GET(
  request: NextRequest,
  { params }: { params: { shortCode: string } }
) {
  const { shortCode } = params;

  const rows = await sql`
    SELECT original_url FROM urls WHERE short_code = ${shortCode}
  `;

  if (rows.length === 0) {
    return NextResponse.json({ error: 'Short URL not found' }, { status: 404 });
  }

  // Increment click count
  await sql`UPDATE urls SET clicks = clicks + 1 WHERE short_code = ${shortCode}`;

  return NextResponse.redirect(rows[0].original_url);
}
