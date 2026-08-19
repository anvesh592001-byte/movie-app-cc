'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

interface TrailerModalProps {
  movieId: number;
  movieTitle: string;
  /** Pass a known trailer key directly to skip the fetch (e.g. from the details page). */
  trailerKey?: string | null;
  onClose: () => void;
}

export default function TrailerModal({
  movieId,
  movieTitle,
  trailerKey: providedKey,
  onClose,
}: TrailerModalProps) {
  const [key, setKey] = useState<string | null | undefined>(providedKey);
  const [status, setStatus] = useState<'loading' | 'ready' | 'unavailable' | 'error'>(
    providedKey !== undefined ? (providedKey ? 'ready' : 'unavailable') : 'loading'
  );
  const closeRef = useRef<HTMLButtonElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (providedKey !== undefined) return;
    let cancelled = false;
    fetch(`/api/movie/${movieId}/trailer`)
      .then((res) => {
        if (!res.ok) throw new Error('failed');
        return res.json();
      })
      .then((data) => {
        if (cancelled) return;
        if (data.trailer?.key) {
          setKey(data.trailer.key);
          setStatus('ready');
        } else {
          setStatus('unavailable');
        }
      })
      .catch(() => {
        if (!cancelled) setStatus('error');
      });
    return () => {
      cancelled = true;
    };
  }, [movieId, providedKey]);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  if (!mounted) return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${movieTitle} trailer`}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl mx-4 animate-scaleIn"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeRef}
          onClick={onClose}
          aria-label="Close trailer"
          className="absolute -top-11 right-0 text-zinc-300 hover:text-white flex items-center gap-1.5 text-sm"
        >
          Close
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        <div className="aspect-video w-full rounded-xl overflow-hidden bg-cine-charcoal border border-cine-border shadow-glow">
          {status === 'loading' && (
            <div className="w-full h-full flex items-center justify-center">
              <div className="w-10 h-10 border-2 border-cine-red border-t-transparent rounded-full animate-spin" />
            </div>
          )}
          {status === 'ready' && key && (
            <iframe
              className="w-full h-full"
              src={`https://www.youtube.com/embed/${key}?autoplay=1&rel=0`}
              title={`${movieTitle} — Official Trailer`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          )}
          {status === 'unavailable' && (
            <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-center px-6">
              <p className="text-zinc-300 font-medium">Official trailer unavailable</p>
              <p className="text-sm text-zinc-500">
                We couldn&apos;t find an official trailer for this title yet.
              </p>
            </div>
          )}
          {status === 'error' && (
            <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-center px-6">
              <p className="text-zinc-300 font-medium">Couldn&apos;t load the trailer</p>
              <p className="text-sm text-zinc-500">Please try again in a moment.</p>
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}
