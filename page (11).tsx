import type { Metadata } from 'next';
import MovieCard from '@/components/MovieCard';
import { discoverMovies, getGenres } from '@/lib/tmdb';
import { buildGenreMap } from '@/components/MovieCard';

interface Props {
  params: { id: string };
  searchParams: { name?: string };
}

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const name = searchParams.name || 'Genre';
  return {
    title: `${name} Movies`,
    description: `Discover the best ${name.toLowerCase()} movies.`,
  };
}

export default async function GenreDetailPage({ params, searchParams }: Props) {
  const genreId = Number(params.id);
  const genreName = searchParams.name || 'Genre';

  let movies;
  let error = false;
  try {
    const [data, { genres }] = await Promise.all([
      discoverMovies({ genre: genreId, sortBy: 'popularity.desc' }),
      getGenres(),
    ]);
    movies = { results: data.results, genres };
  } catch {
    error = true;
    movies = { results: [], genres: [] };
  }

  const genreMap = buildGenreMap(movies.genres);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <h1 className="font-display text-3xl sm:text-4xl tracking-wide text-white mb-1">
        {genreName} Movies
      </h1>
      <p className="text-sm text-zinc-500 mb-8">
        {error ? '' : `${movies.results.length} titles`}
      </p>

      {error && (
        <div className="text-center py-16 text-zinc-400">
          Something went wrong loading this genre. Please try again.
        </div>
      )}

      {!error && movies.results.length === 0 && (
        <div className="text-center py-16 text-zinc-400">No movies found for this genre.</div>
      )}

      {!error && movies.results.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-5 gap-y-8">
          {movies.results.map((movie) => (
            <div key={movie.id} className="mx-auto">
              <MovieCard movie={movie} genreMap={genreMap} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
