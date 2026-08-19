'use client';

import { useState } from 'react';
import WatchlistButton from '@/components/WatchlistButton';
import TrailerModal from '@/components/TrailerModal';

export default function MovieDetailsClient({
  movieId,
  movieTitle,
  trailerKey,
  watchlistMovie,
}: {
  movieId: number;
  movieTitle: string;
  trailerKey: string | null;
  watchlistMovie: {
    id: number;
    title: string;
    poster_path: string | null;
    vote_average: number;
    release_date: string;
  };
}) {
  const [trailerOpen, setTrailerOpen] = useState(false);

  return (
    <>
      <div className="flex flex-wrap items-center gap-3 pt-2">
        <button
          onClick={() => setTrailerOpen(true)}
          className="inline-flex items-center gap-2 bg-cine-red hover:bg-cine-redDark text-white font-semibold px-6 py-3 rounded-full transition-colors shadow-glow"
        >
          <PlayIcon /> Watch Trailer
        </button>
        <WatchlistButton movie={watchlistMovie} variant="full" />
      </div>

      {trailerOpen && (
        <TrailerModal
          movieId={movieId}
          movieTitle={movieTitle}
          trailerKey={trailerKey}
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
