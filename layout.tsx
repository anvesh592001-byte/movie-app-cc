import type { Metadata } from 'next';
import { Bebas_Neue, Inter } from 'next/font/google';
import './globals.css';
import { WatchlistProvider } from '@/context/WatchlistContext';
import Navbar from '@/components/Navbar';

const display = Bebas_Neue({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-display',
});

const body = Inter({
  subsets: ['latin'],
  variable: '--font-body',
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'CineScope — Discover Movies & Watch Trailers',
    template: '%s | CineScope',
  },
  description:
    'A cinematic movie discovery platform. Browse trending and top-rated films, explore detailed movie info and cast, watch official trailers, and build your watchlist.',
  keywords: ['movies', 'trailers', 'movie database', 'IMDb ratings', 'watchlist'],
  openGraph: {
    title: 'CineScope — Discover Movies & Watch Trailers',
    description:
      'Browse trending and top-rated films, explore movie details, and watch official trailers.',
    type: 'website',
    siteName: 'CineScope',
  },
  twitter: {
    card: 'summary_large_image',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="font-body bg-cine-black text-zinc-100 antialiased min-h-screen">
        <WatchlistProvider>
          <Navbar />
          <main className="pt-16 min-h-screen">{children}</main>
          <footer className="border-t border-cine-border px-6 py-10 mt-20 text-center text-sm text-zinc-500">
            <p>
              CineScope is a movie discovery platform. Trailers are embedded from
              official YouTube sources. Movie data provided by TMDB. This product
              uses the TMDB API but is not endorsed or certified by TMDB.
            </p>
          </footer>
        </WatchlistProvider>
      </body>
    </html>
  );
}
