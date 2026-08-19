import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-6 gap-4">
      <span className="font-display text-6xl text-cine-red">404</span>
      <h1 className="font-display text-2xl tracking-wide text-white">Page not found</h1>
      <p className="text-zinc-400 max-w-sm">
        The page you&apos;re looking for doesn&apos;t exist.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 bg-cine-red hover:bg-cine-redDark text-white font-semibold px-6 py-3 rounded-full transition-colors mt-2"
      >
        Back to Home
      </Link>
    </div>
  );
}
