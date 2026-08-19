import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { backdropUrl, getMovieDetails, pickOfficialTrailer, posterUrl } from '@/lib/tmdb';
import {
  formatCurrency,
  formatDate,
  formatRuntime,
  formatYear,
  getCertification,
} from '@/lib/utils';
import RatingBadge from '@/components/RatingBadge';
import CastCarousel from '@/components/CastCarousel';
import MovieRow from '@/components/MovieRow';
import MovieDetailsClient from './MovieDetailsClient';

export const revalidate = 3600;

interface Props {
  params: { id: string };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  try {
    const movie = await getMovieDetails(params.id);
    const backdrop = backdropUrl(movie.backdrop_path, 'w1280');
    return {
      title: movie.title,
      description: movie.overview || `Details, ratings, cast, and trailer for ${movie.title}.`,
      keywords: [movie.title, ...movie.genres.map((g) => g.name), 'movie', 'trailer'],
      openGraph: {
        title: movie.title,
        description: movie.overview,
        images: backdrop ? [{ url: backdrop }] : [],
        type: 'video.movie',
      },
    };
  } catch {
    return { title: 'Movie Not Found' };
  }
}

export default async function MovieDetailsPage({ params }: Props) {
  let movie;
  try {
    movie = await getMovieDetails(params.id);
  } catch {
    notFound();
  }
  if (!movie) notFound();

  const backdrop = backdropUrl(movie.backdrop_path, 'original');
  const poster = posterUrl(movie.poster_path, 'w500');
  const trailer = pickOfficialTrailer(movie.videos);
  const certification = getCertification(movie.release_dates?.results);
  const directors = (movie.credits?.crew ?? []).filter((c) => c.job === 'Director');
  const writers = (movie.credits?.crew ?? [])
    .filter((c) => ['Screenplay', 'Writer', 'Story'].includes(c.job))
    .slice(0, 3);

  return (
    <div className="animate-fadeIn">
      {/* Hero */}
      <section className="relative w-full min-h-[60vh] overflow-hidden">
        {backdrop && (
          <Image src={backdrop} alt="" fill priority className="object-cover object-top" sizes="100vw" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-cine-black via-cine-black/70 to-cine-black/30" />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-28 pb-10 flex flex-col sm:flex-row gap-8">
          {poster && (
            <div className="relative w-40 sm:w-56 aspect-[2/3] rounded-xl overflow-hidden border border-cine-border shadow-card shrink-0 mx-auto sm:mx-0">
              <Image src={poster} alt={`${movie.title} poster`} fill sizes="224px" className="object-cover" />
            </div>
          )}

          <div className="space-y-4 flex-1">
            {movie.tagline && (
              <p className="text-cine-red text-sm font-medium italic">&ldquo;{movie.tagline}&rdquo;</p>
            )}
            <h1 className="font-display text-4xl sm:text-5xl tracking-wide text-white text-balance">
              {movie.title}
            </h1>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-zinc-300">
              <RatingBadge rating={movie.vote_average} voteCount={movie.vote_count} />
              <span>{formatYear(movie.release_date)}</span>
              <span>{formatRuntime(movie.runtime)}</span>
              {certification && (
                <span className="border border-zinc-500 rounded px-1.5 py-0.5 text-xs">
                  {certification}
                </span>
              )}
              {movie.genres?.length > 0 && <span>{movie.genres.map((g) => g.name).join(' · ')}</span>}
            </div>

            <p className="text-zinc-300 max-w-2xl leading-relaxed">
              {movie.overview || 'No overview available for this title.'}
            </p>

            <MovieDetailsClient
              movieId={movie.id}
              movieTitle={movie.title}
              trailerKey={trailer?.key ?? null}
              watchlistMovie={{
                id: movie.id,
                title: movie.title,
                poster_path: movie.poster_path,
                vote_average: movie.vote_average,
                release_date: movie.release_date,
              }}
            />
          </div>
        </div>
      </section>

      {/* Info + cast */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-12">
        <section className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <InfoBlock label="Director" value={directors.map((d) => d.name).join(', ') || 'Unknown'} />
          <InfoBlock label="Writers" value={writers.map((w) => w.name).join(', ') || 'Unknown'} />
          <InfoBlock
            label="Production"
            value={movie.production_companies?.map((c) => c.name).join(', ') || 'Unknown'}
          />
          <InfoBlock
            label="Countries"
            value={movie.production_countries?.map((c) => c.name).join(', ') || 'Unknown'}
          />
          <InfoBlock
            label="Languages"
            value={movie.spoken_languages?.map((l) => l.english_name).join(', ') || 'Unknown'}
          />
          <InfoBlock label="Budget" value={formatCurrency(movie.budget)} />
          <InfoBlock label="Revenue" value={formatCurrency(movie.revenue)} />
          <InfoBlock label="Release Date" value={formatDate(movie.release_date)} />
        </section>

        <section>
          <h2 className="font-display text-2xl tracking-wide text-white mb-4">Cast</h2>
          <CastCarousel cast={movie.credits?.cast ?? []} />
        </section>
      </div>

      {movie.similar?.results && movie.similar.results.length > 0 && (
        <MovieRow title="Similar Movies" movies={movie.similar.results} />
      )}
    </div>
  );
}

function InfoBlock({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500 mb-1">{label}</p>
      <p className="text-sm text-zinc-200">{value}</p>
    </div>
  );
}
