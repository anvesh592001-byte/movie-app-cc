'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useWatchlist } from '@/context/WatchlistContext';
import { posterUrl } from '@/lib/tmdb';
import { formatRating, formatYear } from '@/lib/utils';
import WatchlistButton from '@/components/WatchlistButton';

export default function WatchlistPage() {
  const { items, hydrated } = useWatchlist();

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <h1 className="font-display text-3xl sm:text-4xl tracking-wide text-white mb-1">
        My Watchlist
      </h1>
      <p className="text-sm text-zinc-500 mb-8">
        Saved locally on this device — {items.length} title{items.length === 1 ? '' : 's'}
      </p>

      {!hydrated && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-5">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="skeleton animate-shimmer aspect-[2/3] rounded-xl" />
          ))}
        </div>
      )}

      {hydrated && items.length === 0 && (
        <div className="text-center py-20 text-zinc-400">
          <p className="text-lg mb-2">Your watchlist is empty.</p>
          <p className="text-sm mb-6">Save movies you want to watch later.</p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-cine-red hover:bg-cine-redDark text-white font-semibold px-6 py-3 rounded-full transition-colors"
          >
            Discover Movies
          </Link>
        </div>
      )}

      {hydrated && items.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-5 gap-y-8">
          {items.map((item) => {
            const poster = posterUrl(item.poster_path, 'w342');
            return (
              <div key={item.id} className="relative group">
                <Link href={`/movie/${item.id}`} className="block">
                  <div className="relative aspect-[2/3] rounded-xl overflow-hidden bg-cine-charcoal border border-cine-border group-hover:border-cine-red/60 transition-colors">
                    {poster ? (
                      <Image
                        src={poster}
                        alt={`${item.title} poster`}
                        fill
                        sizes="180px"
                        className="object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-zinc-600 text-xs text-center p-2">
                        No poster available
                      </div>
                    )}
                  </div>
                  <p className="text-sm font-medium text-zinc-100 mt-2 truncate">{item.title}</p>
                  <p className="text-xs text-zinc-500">
                    {formatYear(item.release_date)} · ★ {formatRating(item.vote_average)}
                  </p>
                </Link>
                <div className="absolute top-2 right-2">
                  <WatchlistButton
                    movie={item}
                    className="w-8 h-8 bg-cine-black/70"
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
