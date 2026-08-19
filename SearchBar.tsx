'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { posterUrl } from '@/lib/tmdb';
import { debounce, formatYear } from '@/lib/utils';
import type { MovieSummary } from '@/lib/types';

export default function SearchBar({
  compact = false,
  autoFocus = false,
}: {
  compact?: boolean;
  autoFocus?: boolean;
}) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<MovieSummary[]>([]);
  const [status, setStatus] = useState<'idle' | 'loading' | 'error' | 'done'>('idle');
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  const debouncedSearch = useRef(
    debounce(async (q: string) => {
      if (!q.trim()) {
        setResults([]);
        setStatus('idle');
        return;
      }
      setStatus('loading');
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(q)}`);
        if (!res.ok) throw new Error('search failed');
        const data = await res.json();
        setResults((data.results ?? []).slice(0, 6));
        setStatus('done');
      } catch {
        setStatus('error');
      }
    }, 350)
  ).current;

  useEffect(() => {
    debouncedSearch(query);
  }, [query, debouncedSearch]);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!query.trim()) return;
    setOpen(false);
    router.push(`/search?q=${encodeURIComponent(query.trim())}`);
  }

  return (
    <div ref={containerRef} className="relative w-full">
      <form onSubmit={submit} className="relative">
        <input
          type="search"
          value={query}
          autoFocus={autoFocus}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          placeholder="Search movies, actors, directors..."
          aria-label="Search movies"
          className={`w-full bg-cine-charcoal2/80 border border-cine-border rounded-full py-2 pl-4 pr-10 text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-cine-red/60 transition-all ${
            compact ? '' : 'py-3 text-base'
          }`}
        />
        <button
          type="submit"
          aria-label="Search"
          className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-cine-red"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="7" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
        </button>
      </form>

      {open && query.trim() && (
        <div className="absolute mt-2 w-full glass border border-cine-border rounded-xl shadow-card overflow-hidden z-50 animate-fadeIn">
          {status === 'loading' && (
            <div className="p-4 text-sm text-zinc-400">Searching…</div>
          )}
          {status === 'error' && (
            <div className="p-4 text-sm text-cine-red">
              Something went wrong. Try again.
            </div>
          )}
          {status === 'done' && results.length === 0 && (
            <div className="p-4 text-sm text-zinc-400">
              We couldn&apos;t find that movie. Try another title.
            </div>
          )}
          {status === 'done' && results.length > 0 && (
            <ul>
              {results.map((movie) => {
                const poster = posterUrl(movie.poster_path, 'w200');
                return (
                  <li key={movie.id}>
                    <button
                      onClick={() => {
                        setOpen(false);
                        router.push(`/movie/${movie.id}`);
                      }}
                      className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-white/5 text-left transition-colors"
                    >
                      <div className="relative w-9 h-[54px] shrink-0 rounded overflow-hidden bg-cine-charcoal">
                        {poster ? (
                          <Image src={poster} alt="" fill sizes="36px" className="object-cover" />
                        ) : null}
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm text-zinc-100 truncate">{movie.title}</p>
                        <p className="text-xs text-zinc-500">{formatYear(movie.release_date)}</p>
                      </div>
                    </button>
                  </li>
                );
              })}
              <li>
                <button
                  onClick={submit as unknown as () => void}
                  className="w-full text-center px-4 py-2.5 text-xs font-medium text-cine-red hover:bg-white/5 border-t border-cine-border"
                >
                  See all results for &ldquo;{query}&rdquo;
                </button>
              </li>
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
