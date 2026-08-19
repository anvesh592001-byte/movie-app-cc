'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { posterUrl } from '@/lib/tmdb';
import { formatRating, formatYear } from '@/lib/utils';
import type { Genre, MovieSummary } from '@/lib/types';
import WatchlistButton from './WatchlistButton';
import TrailerModal from './TrailerModal';

export default function MovieCard({
  movie,
  genreMap,
}: {
  movie: MovieSummary;
  genreMap?: Map<number, string>;
}) {
  const [trailerOpen, setTrailerOpen] = useState(false);
  const poster = posterUrl(movie.poster_path, 'w342');
  const genreNames = (movie.genre_ids || [])
    .slice(0, 2)
    .map((id) => genreMap?.get(id))
    .filter(Boolean) as string[];

  return (
    <>
      <div className="group relative w-[160px] sm:w-[180px] shrink-0 animate-fadeIn">
        <Link href={`/movie/${movie.id}`} className="block">
          <div className="relative aspect-[2/3] rounded-xl overflow-hidden bg-cine-charcoal border border-cine-border transition-all duration-300 group-hover:border-cine-red/60 group-hover:shadow-glow">
            {poster ? (
              <Image
                src={poster}
                alt={`${movie.title} poster`}
                fill
                sizes="(max-width: 640px) 160px, 180px"
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-zinc-600 text-xs text-center p-2">
                No poster available
              </div>
            )}

            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

            <div className="absolute inset-x-0 bottom-0 p-3 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
              <div className="flex items-center gap-1.5 text-xs text-yellow-400 font-semibold mb-1">
                <span>★</span>
                <span>{formatRating(movie.vote_average)}</span>
              </div>
              {genreNames.length > 0 && (
                <p className="text-[11px] text-zinc-300 line-clamp-1">
                  {genreNames.join(' · ')}
                </p>
              )}
              <button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setTrailerOpen(true);
                }}
                className="mt-2 w-full flex items-center justify-center gap-1.5 bg-cine-red hover:bg-cine-redDark text-white text-xs font-semibold py-1.5 rounded-full transition-colors"
              >
                <PlayIcon /> Trailer
              </button>
            </div>

            <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <WatchlistButton
                movie={{
                  id: movie.id,
                  title: movie.title,
                  poster_path: movie.poster_path,
                  vote_average: movie.vote_average,
                  release_date: movie.release_date,
                }}
                className="w-7 h-7"
              />
            </div>
          </div>

          <div className="mt-2">
            <p className="text-sm font-medium text-zinc-100 truncate">{movie.title}</p>
            <p className="text-xs text-zinc-500">{formatYear(movie.release_date)}</p>
          </div>
        </Link>
      </div>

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
    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}

export function buildGenreMap(genres: Genre[]): Map<number, string> {
  return new Map(genres.map((g) => [g.id, g.name]));
}
