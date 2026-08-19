'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { backdropUrl, posterUrl } from '@/lib/tmdb';
import { formatRuntime, formatYear } from '@/lib/utils';
import type { Genre, MovieDetails } from '@/lib/types';
import RatingBadge from './RatingBadge';
import TrailerModal from './TrailerModal';

export default function Hero({
  movie,
  genres,
}: {
  movie: MovieDetails;
  genres: Genre[];
}) {
  const [trailerOpen, setTrailerOpen] = useState(false);
  const backdrop = backdropUrl(movie.backdrop_path, 'original');
  const poster = posterUrl(movie.poster_path, 'w500');
  const genreNames = movie.genres?.length
    ? movie.genres.map((g) => g.name)
    : (movie.genre_ids || [])
        .map((id) => genres.find((g) => g.id === id)?.name)
        .filter(Boolean);

  return (
    <>
      <section className="relative w-full h-[78vh] min-h-[520px] max-h-[820px] overflow-hidden">
        {backdrop ? (
          <Image
            src={backdrop}
            alt=""
            fill
            priority
            className="object-cover object-top"
            sizes="100vw"
          />
        ) : (
          <div className="absolute inset-0 bg-cine-charcoal" />
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-cine-black via-cine-black/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-cine-black/90 via-cine-black/20 to-transparent" />

        <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 flex items-end pb-16 sm:pb-20">
          <div className="flex items-end gap-8 max-w-3xl">
            {poster && (
              <div className="hidden md:block relative w-48 aspect-[2/3] rounded-xl overflow-hidden border border-cine-border shadow-card shrink-0">
                <Image src={poster} alt={`${movie.title} poster`} fill sizes="192px" className="object-cover" />
              </div>
            )}

            <div className="space-y-4">
              <span className="inline-block text-xs font-semibold tracking-widest text-cine-red uppercase">
                Featured Movie
              </span>
              <h1 className="font-display text-4xl sm:text-6xl leading-[0.95] tracking-wide text-white text-balance">
                {movie.title}
              </h1>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-zinc-300">
                <RatingBadge rating={movie.vote_average} voteCount={movie.vote_count} size="sm" />
                <span>{formatYear(movie.release_date)}</span>
                <span>{formatRuntime(movie.runtime)}</span>
                {genreNames.length > 0 && <span>{genreNames.slice(0, 3).join(' · ')}</span>}
              </div>

              <p className="text-sm sm:text-base text-zinc-300 line-clamp-3 max-w-xl">
                {movie.overview || 'No overview available for this title.'}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  onClick={() => setTrailerOpen(true)}
                  className="inline-flex items-center gap-2 bg-cine-red hover:bg-cine-redDark text-white font-semibold px-6 py-3 rounded-full transition-colors shadow-glow"
                >
                  <PlayIcon /> Watch Trailer
                </button>
                <Link
                  href={`/movie/${movie.id}`}
                  className="inline-flex items-center gap-2 glass border border-cine-border hover:border-white text-white font-semibold px-6 py-3 rounded-full transition-colors"
                >
                  View Details
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {trailerOpen && (
        <TrailerModal
          movieId={movie.id}
          movieTitle={movie.title}
          onClose={() => setTrailerOpen(false)}
        />
      )}
    </>
  );
}

function PlayIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}
