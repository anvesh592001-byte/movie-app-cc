'use client';

import { useState } from 'react';
import type { Genre } from '@/lib/types';

export interface FilterState {
  genre?: number;
  year?: number;
  minRating?: number;
  language?: string;
  sortBy: string;
}

const SORT_OPTIONS = [
  { value: 'popularity.desc', label: 'Most Popular' },
  { value: 'vote_average.desc', label: 'Highest Rated' },
  { value: 'primary_release_date.desc', label: 'Newest' },
  { value: 'primary_release_date.asc', label: 'Oldest' },
];

const LANGUAGES = [
  { value: '', label: 'Any Language' },
  { value: 'en', label: 'English' },
  { value: 'es', label: 'Spanish' },
  { value: 'fr', label: 'French' },
  { value: 'ja', label: 'Japanese' },
  { value: 'ko', label: 'Korean' },
  { value: 'hi', label: 'Hindi' },
  { value: 'te', label: 'Telugu' },
  { value: 'ta', label: 'Tamil' },
  { value: 'de', label: 'German' },
  { value: 'zh', label: 'Chinese' },
];

const CURRENT_YEAR = new Date().getFullYear();
const YEARS = Array.from({ length: 60 }, (_, i) => CURRENT_YEAR + 1 - i);

function FilterFields({
  genres,
  filters,
  onChange,
}: {
  genres: Genre[];
  filters: FilterState;
  onChange: (next: FilterState) => void;
}) {
  return (
    <div className="space-y-6">
      <div>
        <label className="block text-xs font-semibold uppercase tracking-wide text-zinc-400 mb-2">
          Genre
        </label>
        <select
          value={filters.genre ?? ''}
          onChange={(e) =>
            onChange({ ...filters, genre: e.target.value ? Number(e.target.value) : undefined })
          }
          className="w-full bg-cine-charcoal2 border border-cine-border rounded-lg px-3 py-2 text-sm text-zinc-100 focus:outline-none focus:ring-2 focus:ring-cine-red/60"
        >
          <option value="">All Genres</option>
          {genres.map((g) => (
            <option key={g.id} value={g.id}>
              {g.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wide text-zinc-400 mb-2">
          Release Year
        </label>
        <select
          value={filters.year ?? ''}
          onChange={(e) =>
            onChange({ ...filters, year: e.target.value ? Number(e.target.value) : undefined })
          }
          className="w-full bg-cine-charcoal2 border border-cine-border rounded-lg px-3 py-2 text-sm text-zinc-100 focus:outline-none focus:ring-2 focus:ring-cine-red/60"
        >
          <option value="">Any Year</option>
          {YEARS.map((y) => (
            <option key={y} value={y}>
              {y}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wide text-zinc-400 mb-2">
          Minimum IMDb Rating: {filters.minRating ?? 0}
        </label>
        <input
          type="range"
          min={0}
          max={9}
          step={1}
          value={filters.minRating ?? 0}
          onChange={(e) => onChange({ ...filters, minRating: Number(e.target.value) || undefined })}
          className="w-full accent-cine-red"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wide text-zinc-400 mb-2">
          Language
        </label>
        <select
          value={filters.language ?? ''}
          onChange={(e) => onChange({ ...filters, language: e.target.value || undefined })}
          className="w-full bg-cine-charcoal2 border border-cine-border rounded-lg px-3 py-2 text-sm text-zinc-100 focus:outline-none focus:ring-2 focus:ring-cine-red/60"
        >
          {LANGUAGES.map((l) => (
            <option key={l.value} value={l.value}>
              {l.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wide text-zinc-400 mb-2">
          Sort By
        </label>
        <select
          value={filters.sortBy}
          onChange={(e) => onChange({ ...filters, sortBy: e.target.value })}
          className="w-full bg-cine-charcoal2 border border-cine-border rounded-lg px-3 py-2 text-sm text-zinc-100 focus:outline-none focus:ring-2 focus:ring-cine-red/60"
        >
          {SORT_OPTIONS.map((s) => (
            <option key={s.value} value={s.value}>
              {s.label}
            </option>
          ))}
        </select>
      </div>

      <button
        onClick={() => onChange({ sortBy: 'popularity.desc' })}
        className="w-full text-center text-xs font-medium text-zinc-400 hover:text-cine-red py-2"
      >
        Reset Filters
      </button>
    </div>
  );
}

export default function FilterDrawer({
  genres,
  filters,
  onChange,
}: {
  genres: Genre[];
  filters: FilterState;
  onChange: (next: FilterState) => void;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden lg:block w-64 shrink-0">
        <div className="glass border border-cine-border rounded-xl p-5 sticky top-24">
          <h3 className="font-display text-lg tracking-wide text-white mb-4">Filters</h3>
          <FilterFields genres={genres} filters={filters} onChange={onChange} />
        </div>
      </aside>

      {/* Mobile trigger */}
      <button
        onClick={() => setMobileOpen(true)}
        className="lg:hidden flex items-center gap-2 self-start glass border border-cine-border rounded-full px-4 py-2 text-sm text-zinc-200 mb-4"
      >
        <FilterIcon /> Filters
      </button>

      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-[90] flex justify-end">
          <div
            className="absolute inset-0 bg-black/70 animate-fadeIn"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative w-[85%] max-w-sm h-full bg-cine-charcoal border-l border-cine-border p-5 overflow-y-auto animate-fadeIn">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display text-lg tracking-wide text-white">Filters</h3>
              <button
                onClick={() => setMobileOpen(false)}
                aria-label="Close filters"
                className="text-zinc-400 hover:text-white"
              >
                ✕
              </button>
            </div>
            <FilterFields genres={genres} filters={filters} onChange={onChange} />
            <button
              onClick={() => setMobileOpen(false)}
              className="w-full mt-6 bg-cine-red hover:bg-cine-redDark text-white font-semibold py-2.5 rounded-full"
            >
              Show Results
            </button>
          </div>
        </div>
      )}
    </>
  );
}

function FilterIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <line x1="4" y1="6" x2="20" y2="6" />
      <line x1="8" y1="12" x2="16" y2="12" />
      <line x1="11" y1="18" x2="13" y2="18" />
    </svg>
  );
}
