import { NextRequest, NextResponse } from 'next/server';
import { discoverMovies, TmdbError } from '@/lib/tmdb';

export async function GET(req: NextRequest) {
  const params = req.nextUrl.searchParams;

  try {
    const data = await discoverMovies({
      genre: params.get('genre') ? Number(params.get('genre')) : undefined,
      year: params.get('year') ? Number(params.get('year')) : undefined,
      minRating: params.get('minRating') ? Number(params.get('minRating')) : undefined,
      language: params.get('language') || undefined,
      sortBy: params.get('sortBy') || undefined,
      page: params.get('page') ? Number(params.get('page')) : 1,
    });
    return NextResponse.json(data);
  } catch (err) {
    const status = err instanceof TmdbError ? err.status : 500;
    return NextResponse.json(
      { error: 'Failed to load movies. Please try again.' },
      { status }
    );
  }
}
