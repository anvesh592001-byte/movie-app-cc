'use client';

import { useEffect, useState } from 'react';
import MovieCard, { buildGenreMap } from '@/components/MovieCard';
import { SearchResultsSkeleton } from '@/components/Skeletons';
import FilterDrawer, { FilterState } from '@/components/FilterDrawer';
import type { Genre, MovieSummary } from '@/lib/types';

const SORT_PRESETS: Record<string, string> = {
  trending: 'popularity.desc',
  popular: 'popularity.desc',
  top_rated: 'vote_average.desc',
  now_playing: 'primary_release_date.desc',
  upcoming: 'primary_release_date.desc',
};

export default function MoviesBrowser({
  genres,
  initialSort,
}: {
  genres: Genre[];
  initialSort?: string;
}) {
  const [filters, setFilters] = useState<FilterState>({
    sortBy: (initialSort && SORT_PRESETS[initialSort]) || 'popularity.desc',
  });
  const [page, setPage] = useState(1);
  const [movies, setMovies] = useState<MovieSummary[]>([]);
  const [status, setStatus] = useState<'loading' | 'done' | 'error'>('loading');
  const [totalPages, setTotalPages] = useState(1);
  const genreMap = buildGenreMap(genres);

  useEffect(() => {
    setPage(1);
  }, [filters]);

  useEffect(() => {
    let cancelled = false;
    setStatus('loading');

    const params = new URLSearchParams();
    if (filters.genre) params.set('genre', String(filters.genre));
    if (filters.year) params.set('year', String(filters.year));
    if (filters.minRating) params.set('minRating', String(filters.minRating));
    if (filters.language) params.set('language', filters.language);
    params.set('sortBy', filters.sortBy);
    params.set('page', String(page));

    fetch(`/api/discover?${params.toString()}`)
      .then((res) => {
        if (!res.ok) throw new Error('failed');
        return res.json();
      })
      .then((data) => {
        if (cancelled) return;
        setMovies((prev) => (page === 1 ? data.results : [...prev, ...data.results]));
        setTotalPages(data.total_pages ?? 1);
        setStatus('done');
      })
      .catch(() => {
        if (!cancelled) setStatus('error');
      });

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters, page]);

  return (
    <>
      <FilterDrawer genres={genres} filters={filters} onChange={setFilters} />

      <div className="flex-1">
        {status === 'loading' && page === 1 && <SearchResultsSkeleton />}

        {status === 'error' && (
          <div className="text-center py-16 text-zinc-400">
            Something went wrong loading movies. Please try again.
          </div>
        )}

        {status !== 'error' && movies.length === 0 && status === 'done' && (
          <div className="text-center py-16 text-zinc-400">
            No movies match these filters. Try adjusting them.
          </div>
        )}

        {movies.length > 0 && (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-5 gap-y-8">
              {movies.map((movie) => (
                <div key={movie.id} className="mx-auto">
                  <MovieCard movie={movie} genreMap={genreMap} />
                </div>
              ))}
            </div>

            {page < totalPages && (
              <div className="flex justify-center mt-10">
                <button
                  onClick={() => setPage((p) => p + 1)}
                  disabled={status === 'loading'}
                  className="glass border border-cine-border hover:border-cine-red text-white font-semibold px-8 py-3 rounded-full transition-colors disabled:opacity-50"
                >
                  {status === 'loading' ? 'Loading…' : 'Load More'}
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </>
  );
}
