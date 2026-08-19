import { NextRequest, NextResponse } from 'next/server';
import { getMovieDetails, pickOfficialTrailer, TmdbError } from '@/lib/tmdb';

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const movie = await getMovieDetails(params.id);
    const trailer = pickOfficialTrailer(movie.videos);
    return NextResponse.json({ trailer });
  } catch (err) {
    const status = err instanceof TmdbError ? err.status : 500;
    return NextResponse.json({ error: 'Failed to load trailer.' }, { status });
  }
}
