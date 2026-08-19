# CineScope

A cinematic movie discovery and trailer streaming web app. Browse trending
and top-rated movies, search by title/actor/director, filter by genre/year/
rating/language, view rich movie detail pages with cast and ratings, watch
official YouTube trailers, and build a personal watchlist.

Built with **Next.js 14 (App Router)**, **React 18**, **TypeScript**, and
**Tailwind CSS**, backed by the **TMDB API**.

---

## 1. Get a TMDB API key (free)

1. Create an account at https://www.themoviedb.org/
2. Go to **Settings → API** → request an API key (choose "Developer").
3. Copy either the **API Key (v3 auth)** or the **API Read Access Token (v4 auth)**.

TMDB's `vote_average` field is the aggregated rating used throughout this app
(labeled "IMDb-style rating" in the UI copy). TMDB movie objects also include
an `imdb_id`, which you can use to cross-link to IMDb pages if you later wire
up a supplemental ratings provider.

## 2. Install & configure

```bash
npm install
cp .env.local.example .env.local
```

Edit `.env.local` and set **one** of:

```
TMDB_API_KEY=your_v3_api_key_here
```

or

```
TMDB_READ_ACCESS_TOKEN=your_v4_read_access_token_here
```

Both `TMDB_API_KEY` and `TMDB_READ_ACCESS_TOKEN` are read only on the server
(inside `lib/tmdb.ts` and the `app/api/*` route handlers) — they are never
sent to the browser.

## 3. Run it

```bash
npm run dev
```

Open http://localhost:3000.

## 4. Build for production

```bash
npm run build
npm run start
```

---

## Project structure

```
app/
  page.tsx                 Home page (hero + horizontal sections)
  movie/[id]/page.tsx       Movie details page
  search/page.tsx           Search results page
  movies/page.tsx           Browse + filters page
  genres/page.tsx           Genre grid
  genre/[id]/page.tsx       Movies within a genre
  watchlist/page.tsx        Local watchlist
  api/search/route.ts       Server-side search proxy (hides API key)
  api/discover/route.ts     Server-side discover/filter proxy
  api/movie/[id]/trailer/   Server-side trailer lookup proxy
components/                 Reusable UI (cards, rows, hero, modal, filters...)
context/WatchlistContext.tsx  localStorage-backed watchlist state
lib/tmdb.ts                 TMDB API client (server-only)
lib/utils.ts                 Formatting helpers
lib/types.ts                 Shared TypeScript types
```

## Notes on data & compliance

- All movie metadata, posters, backdrops, cast info, and trailer video IDs
  come from the TMDB API. This product uses the TMDB API but is not endorsed
  or certified by TMDB.
- Trailers are played via official **YouTube embeds only** — the app never
  hosts, downloads, or redistributes copyrighted films. If TMDB has no
  official trailer for a title, the trailer modal shows **"Official trailer
  unavailable"** instead of fabricating a video.
- Ratings that aren't available are shown as **"N/A" / "No rating"** rather
  than invented.
- The watchlist is stored in the browser's `localStorage` for this initial
  version. The `WatchlistContext` is isolated so it can be swapped for a
  database-backed implementation (with auth) later without touching the UI
  components that consume it.
- API keys are read from environment variables only inside server-side files
  (`lib/tmdb.ts`, `app/api/**/route.ts`) and are never bundled into
  client-side JavaScript.

## Extending it

- **Auth + persistent watchlist**: swap `WatchlistContext`'s localStorage
  calls for calls to your own API route backed by a database; the rest of
  the app is unaffected.
- **Supplemental ratings provider**: add a `MOVIE_RATINGS_API_KEY` to
  `.env.local` and extend `lib/tmdb.ts` with a fetch that cross-references
  `imdb_id` from `getMovieDetails`.
- **More filters**: `components/FilterDrawer.tsx` and `lib/tmdb.ts`'s
  `discoverMovies` already support genre/year/rating/language/sort — add
  more TMDB `discover` query params the same way.
