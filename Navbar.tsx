'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import SearchBar from './SearchBar';

const LINKS = [
  { href: '/', label: 'Home' },
  { href: '/movies', label: 'Movies' },
  { href: '/genres', label: 'Genres' },
  { href: '/movies?sort=trending', label: 'Trending' },
  { href: '/movies?sort=top_rated', label: 'Top Rated' },
  { href: '/watchlist', label: 'Watchlist' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled ? 'glass border-b border-cine-border' : 'bg-gradient-to-b from-black/80 to-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link
            href="/"
            className="font-display text-2xl tracking-wider text-white flex items-center gap-1"
          >
            CINE<span className="text-cine-red">SCOPE</span>
          </Link>
          <nav className="hidden lg:flex items-center gap-6">
            {LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-zinc-300 hover:text-white transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden md:block w-72">
            <SearchBar compact />
          </div>
          <button
            aria-label="Toggle search"
            onClick={() => setSearchOpen((s) => !s)}
            className="md:hidden p-2 rounded-full hover:bg-white/10 text-zinc-200"
          >
            <SearchIcon />
          </button>
          <button
            aria-label="Toggle menu"
            onClick={() => setMobileOpen((s) => !s)}
            className="lg:hidden p-2 rounded-full hover:bg-white/10 text-zinc-200"
          >
            <MenuIcon />
          </button>
        </div>
      </div>

      {searchOpen && (
        <div className="md:hidden px-4 pb-4 animate-fadeIn">
          <SearchBar compact autoFocus />
        </div>
      )}

      {mobileOpen && (
        <nav className="lg:hidden glass border-t border-cine-border px-4 py-4 flex flex-col gap-3 animate-fadeIn">
          {LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-base font-medium text-zinc-200 hover:text-cine-red py-2"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}

function SearchIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="11" cy="11" r="7" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  );
}
