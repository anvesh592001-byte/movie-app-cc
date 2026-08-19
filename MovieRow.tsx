'use client';

import { useRef } from 'react';
import Link from 'next/link';
import MovieCard from './MovieCard';
import type { Genre, MovieSummary } from '@/lib/types';
import { buildGenreMap } from './MovieCard';

export default function MovieRow({
  title,
  movies,
  genres,
  viewAllHref,
}: {
  title: string;
  movies: MovieSummary[];
  genres?: Genre[];
  viewAllHref?: string;
}) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const genreMap = genres ? buildGenreMap(genres) : undefined;

  function scroll(direction: 'left' | 'right') {
    const el = scrollerRef.current;
    if (!el) return;
    const amount = el.clientWidth * 0.85;
    el.scrollBy({ left: direction === 'left' ? -amount : amount, behavior: 'smooth' });
  }

  if (!movies || movies.length === 0) return null;

  return (
    <section className="py-6 animate-fadeIn">
      <div className="flex items-center justify-between px-4 sm:px-6 mb-3">
        <h2 className="font-display text-2xl sm:text-3xl tracking-wide text-white">
          {title}
        </h2>
        <div className="flex items-center gap-2">
          {viewAllHref && (
            <Link
              href={viewAllHref}
              className="text-xs sm:text-sm font-medium text-zinc-400 hover:text-cine-red mr-2"
            >
              View All
            </Link>
          )}
          <button
            aria-label={`Scroll ${title} left`}
            onClick={() => scroll('left')}
            className="hidden sm:flex w-8 h-8 items-center justify-center rounded-full border border-cine-border text-zinc-400 hover:text-white hover:border-white transition-colors"
          >
            ‹
          </button>
          <button
            aria-label={`Scroll ${title} right`}
            onClick={() => scroll('right')}
            className="hidden sm:flex w-8 h-8 items-center justify-center rounded-full border border-cine-border text-zinc-400 hover:text-white hover:border-white transition-colors"
          >
            ›
          </button>
        </div>
      </div>

      <div
        ref={scrollerRef}
        className="scroll-row flex gap-4 overflow-x-auto px-4 sm:px-6 pb-2 snap-x snap-mandatory"
      >
        {movies.map((movie) => (
          <div key={movie.id} className="snap-start">
            <MovieCard movie={movie} genreMap={genreMap} />
          </div>
        ))}
      </div>
    </section>
  );
}
