'use client';

import { useEffect } from 'react';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-6 gap-4">
      <span className="font-display text-5xl text-cine-red">Oops</span>
      <h1 className="font-display text-2xl tracking-wide text-white">Something went wrong</h1>
      <p className="text-zinc-400 max-w-sm">
        We ran into a problem loading this page. This is usually temporary.
      </p>
      <button
        onClick={reset}
        className="inline-flex items-center gap-2 bg-cine-red hover:bg-cine-redDark text-white font-semibold px-6 py-3 rounded-full transition-colors mt-2"
      >
        Try Again
      </button>
    </div>
  );
}
