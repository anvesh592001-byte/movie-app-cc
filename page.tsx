import type { Metadata } from 'next';
import { getGenres } from '@/lib/tmdb';
import MoviesBrowser from './MoviesBrowser';

export const metadata: Metadata = {
  title: 'Browse Movies',
  description: 'Browse and filter movies by genre, year, rating, and language.',
};

export default async function MoviesPage({
  searchParams,
}: {
  searchParams: { sort?: string };
}) {
  const { genres } = await getGenres().catch(() => ({ genres: [] }));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <h1 className="font-display text-3xl sm:text-4xl tracking-wide text-white mb-6">
        Browse Movies
      </h1>
      <div className="flex flex-col lg:flex-row gap-8">
        <MoviesBrowser genres={genres} initialSort={searchParams.sort} />
      </div>
    </div>
  );
}
