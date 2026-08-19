'use client';

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  ReactNode,
} from 'react';
import type { WatchlistItem } from '@/lib/types';

const STORAGE_KEY = 'cinescope:watchlist';

interface WatchlistContextValue {
  items: WatchlistItem[];
  isSaved: (id: number) => boolean;
  toggle: (item: Omit<WatchlistItem, 'addedAt'>) => void;
  remove: (id: number) => void;
  hydrated: boolean;
}

const WatchlistContext = createContext<WatchlistContextValue | null>(null);

export function WatchlistProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<WatchlistItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        setItems(JSON.parse(raw));
      }
    } catch {
      // ignore corrupt storage
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items, hydrated]);

  const value = useMemo<WatchlistContextValue>(
    () => ({
      items,
      hydrated,
      isSaved: (id: number) => items.some((i) => i.id === id),
      toggle: (item) => {
        setItems((prev) => {
          const exists = prev.some((i) => i.id === item.id);
          if (exists) {
            return prev.filter((i) => i.id !== item.id);
          }
          return [{ ...item, addedAt: Date.now() }, ...prev];
        });
      },
      remove: (id: number) => {
        setItems((prev) => prev.filter((i) => i.id !== id));
      },
    }),
    [items, hydrated]
  );

  return (
    <WatchlistContext.Provider value={value}>
      {children}
    </WatchlistContext.Provider>
  );
}

export function useWatchlist() {
  const ctx = useContext(WatchlistContext);
  if (!ctx) {
    throw new Error('useWatchlist must be used within a WatchlistProvider');
  }
  return ctx;
}
