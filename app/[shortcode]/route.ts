import { NextRequest, NextResponse } from 'next/server';
import { sql } from '@/lib/db';

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ shortcode: string }> }
) {
  const { shortcode } = await params;

  try {
    // One statement: count the click and fetch the destination together.
    const rows = await sql`
      UPDATE urls SET clicks = clicks + 1
      WHERE short_code = ${shortcode}
      RETURNING original_url
    `;
    if (rows.length === 0) {
      return NextResponse.json({ error: 'Short URL not found' }, { status: 404 });
    }
    return NextResponse.redirect(rows[0].original_url);
  } catch (error) {
    console.error('Redirect failed', error);
    return NextResponse.json({ error: 'Something went wrong' }, { status: 500 });
  }
}
