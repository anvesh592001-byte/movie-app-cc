import type {
  DiscoverFilters,
  Genre,
  MovieDetails,
  MovieSummary,
  PaginatedResponse,
} from './types';

const BASE_URL = 'https://api.themoviedb.org/3';

/**
 * All TMDB calls happen on the server (route handlers or server components),
 * so the API key/token is never sent to the browser. Vercel/Next will inline
 * this only into server bundles because it is read from process.env inside
 * server-only files.
 */
function authHeaders(): HeadersInit {
  const token = process.env.TMDB_READ_ACCESS_TOKEN;
  if (token) {
    return { Authorization: `Bearer ${token}` };
  }
  return {};
}

function withKey(path: string): string {
  const key = process.env.TMDB_API_KEY;
  const token = process.env.TMDB_READ_ACCESS_TOKEN;
  if (token) return `${BASE_URL}${path}`;
  if (!key) {
    throw new Error(
      'TMDB API key missing. Set TMDB_API_KEY or TMDB_READ_ACCESS_TOKEN in your .env.local file.'
    );
  }
  const separator = path.includes('?') ? '&' : '?';
  return `${BASE_URL}${path}${separator}api_key=${key}`;
}

class TmdbError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
    this.name = 'TmdbError';
  }
}

async function tmdbFetch<T>(
  path: string,
  revalidateSeconds = 3600
): Promise<T> {
  const url = withKey(path);
  const res = await fetch(url, {
    headers: authHeaders(),
    next: { revalidate: revalidateSeconds },
  });

  if (!res.ok) {
    if (res.status === 404) {
      throw new TmdbError('Not found', 404);
    }
    throw new TmdbError(`TMDB request failed with status ${res.status}`, res.status);
  }

  return res.json() as Promise<T>;
}

export { TmdbError };

export const IMAGE_BASE = 'https://image.tmdb.org/t/p';

export function posterUrl(path: string | null, size: 'w200' | 'w342' | 'w500' | 'w780' = 'w500') {
  if (!path) return null;
  return `${IMAGE_BASE}/${size}${path}`;
}

export function backdropUrl(path: string | null, size: 'w780' | 'w1280' | 'original' = 'w1280') {
  if (!path) return null;
  return `${IMAGE_BASE}/${size}${path}`;
}

export function profileUrl(path: string | null, size: 'w185' | 'h632' = 'w185') {
  if (!path) return null;
  return `${IMAGE_BASE}/${size}${path}`;
}

export async function getTrending(
  window: 'day' | 'week' = 'week'
): Promise<PaginatedResponse<MovieSummary>> {
  return tmdbFetch(`/trending/movie/${window}`, 3600);
}

export async function getPopular(page = 1): Promise<PaginatedResponse<MovieSummary>> {
  return tmdbFetch(`/movie/popular?page=${page}`, 3600);
}

export async function getTopRated(page = 1): Promise<PaginatedResponse<MovieSummary>> {
  return tmdbFetch(`/movie/top_rated?page=${page}`, 3600);
}

export async function getNowPlaying(page = 1): Promise<PaginatedResponse<MovieSummary>> {
  return tmdbFetch(`/movie/now_playing?page=${page}`, 3600);
}

export async function getUpcoming(page = 1): Promise<PaginatedResponse<MovieSummary>> {
  return tmdbFetch(`/movie/upcoming?page=${page}`, 3600);
}

export async function getGenres(): Promise<{ genres: Genre[] }> {
  return tmdbFetch('/genre/movie/list', 86400);
}

export async function getMovieDetails(id: number | string): Promise<MovieDetails> {
  return tmdbFetch(
    `/movie/${id}?append_to_response=credits,videos,similar,release_dates`,
    3600
  );
}

export async function searchMovies(
  query: string,
  page = 1
): Promise<PaginatedResponse<MovieSummary>> {
  if (!query.trim()) {
    return { page: 1, results: [], total_pages: 0, total_results: 0 };
  }
  return tmdbFetch(
    `/search/movie?query=${encodeURIComponent(query)}&page=${page}&include_adult=false`,
    600
  );
}

export async function discoverMovies(
  filters: DiscoverFilters
): Promise<PaginatedResponse<MovieSummary>> {
  const params = new URLSearchParams();
  params.set('page', String(filters.page ?? 1));
  params.set('sort_by', filters.sortBy ?? 'popularity.desc');
  if (filters.genre) params.set('with_genres', String(filters.genre));
  if (filters.year) params.set('primary_release_year', String(filters.year));
  if (filters.minRating) params.set('vote_average.gte', String(filters.minRating));
  if (filters.language) params.set('with_original_language', filters.language);
  params.set('vote_count.gte', '10');

  return tmdbFetch(`/discover/movie?${params.toString()}`, 1800);
}

/** Finds the best official YouTube trailer from a movie's video results. */
export function pickOfficialTrailer(
  videos?: { results: { key: string; site: string; type: string; official: boolean; name: string }[] }
): { key: string; name: string } | null {
  const results = videos?.results ?? [];
  const youtube = results.filter((v) => v.site === 'YouTube');
  if (youtube.length === 0) return null;

  const officialTrailer = youtube.find((v) => v.official && v.type === 'Trailer');
  if (officialTrailer) return { key: officialTrailer.key, name: officialTrailer.name };

  const anyTrailer = youtube.find((v) => v.type === 'Trailer');
  if (anyTrailer) return { key: anyTrailer.key, name: anyTrailer.name };

  const teaser = youtube.find((v) => v.type === 'Teaser');
  if (teaser) return { key: teaser.key, name: teaser.name };

  return { key: youtube[0].key, name: youtube[0].name };
}
