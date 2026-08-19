import type { Metadata } from 'next';
import GenreGrid from '@/components/GenreGrid';
import { getGenres } from '@/lib/tmdb';

export const metadata: Metadata = {
  title: 'Genres',
  description: 'Explore movies by genre — action, drama, sci-fi, horror, and more.',
};

export default async function GenresPage() {
  const { genres } = await getGenres().catch(() => ({ genres: [] }));

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <h1 className="font-display text-3xl sm:text-4xl tracking-wide text-white mb-6">
        Browse by Genre
      </h1>
      <GenreGrid genres={genres} />
    </div>
  );
}
