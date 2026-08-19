import { NextRequest, NextResponse } from 'next/server';
import { searchMovies, TmdbError } from '@/lib/tmdb';

export async function GET(req: NextRequest) {
  const query = req.nextUrl.searchParams.get('q') ?? '';
  const page = Number(req.nextUrl.searchParams.get('page') ?? '1');

  try {
    const data = await searchMovies(query, page);
    return NextResponse.json(data);
  } catch (err) {
    const status = err instanceof TmdbError ? err.status : 500;
    return NextResponse.json(
      { error: 'Failed to search movies. Please try again.' },
      { status }
    );
  }
}
