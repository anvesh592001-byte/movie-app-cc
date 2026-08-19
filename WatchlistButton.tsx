'use client';

import { useWatchlist } from '@/context/WatchlistContext';
import { cn } from '@/lib/utils';

export default function WatchlistButton({
  movie,
  variant = 'icon',
  className,
}: {
  movie: {
    id: number;
    title: string;
    poster_path: string | null;
    vote_average: number;
    release_date: string;
  };
  variant?: 'icon' | 'full';
  className?: string;
}) {
  const { isSaved, toggle } = useWatchlist();
  const saved = isSaved(movie.id);

  function handleClick(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    toggle(movie);
  }

  if (variant === 'icon') {
    return (
      <button
        onClick={handleClick}
        aria-label={saved ? 'Remove from watchlist' : 'Add to watchlist'}
        aria-pressed={saved}
        className={cn(
          'flex items-center justify-center w-9 h-9 rounded-full glass border border-cine-border hover:border-cine-red transition-colors',
          saved && 'bg-cine-red border-cine-red',
          className
        )}
      >
        <BookmarkIcon filled={saved} />
      </button>
    );
  }

  return (
    <button
      onClick={handleClick}
      aria-pressed={saved}
      className={cn(
        'inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold border transition-colors',
        saved
          ? 'bg-cine-red border-cine-red text-white'
          : 'bg-transparent border-zinc-500 text-zinc-100 hover:border-white',
        className
      )}
    >
      <BookmarkIcon filled={saved} />
      {saved ? 'In Watchlist' : 'Add to Watchlist'}
    </button>
  );
}

function BookmarkIcon({ filled }: { filled: boolean }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z" />
    </svg>
  );
}
