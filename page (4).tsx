import type { Metadata } from 'next';
import MovieCard from '@/components/MovieCard';
import { getGenres, searchMovies } from '@/lib/tmdb';
import { buildGenreMap } from '@/components/MovieCard';

export const metadata: Metadata = {
  title: 'Search Movies',
};

export default async function SearchPage({
  searchParams,
}: {
  searchParams: { q?: string };
}) {
  const query = searchParams.q?.trim() ?? '';

  if (!query) {
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 text-center text-zinc-400">
        <p>Type a movie title, actor, or director to get started.</p>
      </div>
    );
  }

  let results;
  let error = false;
  try {
    const [data, { genres }] = await Promise.all([searchMovies(query), getGenres()]);
    results = { movies: data.results, genres };
  } catch {
    error = true;
    results = { movies: [], genres: [] };
  }

  const genreMap = buildGenreMap(results.genres);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <h1 className="font-display text-3xl tracking-wide text-white mb-1">
        Search results for &ldquo;{query}&rdquo;
      </h1>
      <p className="text-sm text-zinc-500 mb-8">
        {error ? '' : `${results.movies.length} result${results.movies.length === 1 ? '' : 's'} found`}
      </p>

      {error && (
        <div className="text-center py-16 text-zinc-400">
          <p>Something went wrong while searching. Please try again.</p>
        </div>
      )}

      {!error && results.movies.length === 0 && (
        <div className="text-center py-16 text-zinc-400">
          <p className="text-lg mb-2">We couldn&apos;t find that movie.</p>
          <p className="text-sm">Try another title, actor, or director.</p>
        </div>
      )}

      {!error && results.movies.length > 0 && (
        <div className="flex flex-wrap gap-5">
          {results.movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} genreMap={genreMap} />
          ))}
        </div>
      )}
    </div>
  );
}
