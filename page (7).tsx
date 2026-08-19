import Hero from '@/components/Hero';
import MovieRow from '@/components/MovieRow';
import GenreGrid from '@/components/GenreGrid';
import {
  getGenres,
  getMovieDetails,
  getNowPlaying,
  getPopular,
  getTopRated,
  getTrending,
  getUpcoming,
} from '@/lib/tmdb';

export const revalidate = 3600;

export default async function HomePage() {
  const [trending, popular, topRated, nowPlaying, upcoming, { genres }] =
    await Promise.all([
      getTrending('week').catch(() => ({ results: [] })),
      getPopular().catch(() => ({ results: [] })),
      getTopRated().catch(() => ({ results: [] })),
      getNowPlaying().catch(() => ({ results: [] })),
      getUpcoming().catch(() => ({ results: [] })),
      getGenres().catch(() => ({ genres: [] })),
    ]);

  const featuredSummary = trending.results?.[0] ?? popular.results?.[0];
  const featured = featuredSummary
    ? await getMovieDetails(featuredSummary.id).catch(() => null)
    : null;

  return (
    <div>
      {featured ? (
        <Hero movie={featured} genres={genres} />
      ) : (
        <div className="h-[40vh] flex items-center justify-center text-zinc-500">
          We couldn&apos;t load a featured title right now.
        </div>
      )}

      <div className="max-w-[1600px] mx-auto">
        <MovieRow
          title="Trending Now"
          movies={trending.results ?? []}
          genres={genres}
          viewAllHref="/movies?sort=trending"
        />
        <MovieRow
          title="Popular Movies"
          movies={popular.results ?? []}
          genres={genres}
          viewAllHref="/movies?sort=popular"
        />
        <MovieRow
          title="Top Rated"
          movies={topRated.results ?? []}
          genres={genres}
          viewAllHref="/movies?sort=top_rated"
        />
        <MovieRow
          title="Now Playing"
          movies={nowPlaying.results ?? []}
          genres={genres}
          viewAllHref="/movies?sort=now_playing"
        />
        <MovieRow
          title="Upcoming"
          movies={upcoming.results ?? []}
          genres={genres}
          viewAllHref="/movies?sort=upcoming"
        />

        <section className="px-4 sm:px-6 py-10">
          <h2 className="font-display text-2xl sm:text-3xl tracking-wide text-white mb-4">
            Browse by Genre
          </h2>
          <GenreGrid genres={genres} />
        </section>
      </div>
    </div>
  );
}
