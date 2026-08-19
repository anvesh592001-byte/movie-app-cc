import Link from 'next/link';
import type { Genre } from '@/lib/types';

const GENRE_STYLES: Record<string, string> = {
  Action: 'from-red-900/60 to-red-950/60',
  Adventure: 'from-amber-900/50 to-amber-950/60',
  Animation: 'from-sky-900/50 to-sky-950/60',
  Comedy: 'from-yellow-800/50 to-yellow-950/60',
  Crime: 'from-zinc-800/60 to-zinc-950/60',
  Drama: 'from-purple-900/50 to-purple-950/60',
  Fantasy: 'from-emerald-900/50 to-emerald-950/60',
  Horror: 'from-red-950/70 to-black',
  Mystery: 'from-indigo-900/50 to-indigo-950/60',
  Romance: 'from-pink-900/50 to-pink-950/60',
  'Science Fiction': 'from-cyan-900/50 to-cyan-950/60',
  Thriller: 'from-rose-900/50 to-rose-950/60',
};

export default function GenreGrid({ genres }: { genres: Genre[] }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
      {genres.map((genre) => (
        <Link
          key={genre.id}
          href={`/genre/${genre.id}?name=${encodeURIComponent(genre.name)}`}
          className={`group relative h-28 rounded-xl overflow-hidden border border-cine-border bg-gradient-to-br ${
            GENRE_STYLES[genre.name] || 'from-cine-charcoal to-cine-charcoal2'
          } flex items-center justify-center transition-transform duration-300 hover:-translate-y-1 hover:border-cine-red/60 hover:shadow-glow`}
        >
          <span className="font-display text-xl tracking-wide text-white group-hover:text-cine-red transition-colors">
            {genre.name}
          </span>
        </Link>
      ))}
    </div>
  );
}
