'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function Header() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isSearchOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isSearchOpen]);

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'border-b border-zinc-800 bg-[#0a0a0a]/90 backdrop-blur-md'
            : 'bg-transparent'
        }`}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          {/* Logo */}
          <Link
            href="/"
            className="group flex items-center gap-2 text-lg font-semibold text-white"
          >
            <span className="gradient-text transition-transform duration-300 group-hover:scale-110">
              ◆
            </span>
            <span className="hidden sm:inline">Fusion Property</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-8 md:flex">
            <Link
              href="/about"
              className="link-underline text-sm text-zinc-400 transition-colors hover:text-white"
            >
              about
            </Link>
            <Link
              href="/team"
              className="link-underline text-sm text-zinc-400 transition-colors hover:text-white"
            >
              team
            </Link>
            <Link
              href="/portfolio"
              className="link-underline text-sm text-zinc-400 transition-colors hover:text-white"
            >
              portfolio
            </Link>
            <div className="group relative">
              <button className="link-underline flex items-center gap-1 text-sm text-zinc-400 transition-colors hover:text-white">
                content
                <svg
                  className="h-3 w-3 transition-transform group-hover:rotate-180"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
              <div className="invisible absolute left-0 top-full pt-4 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100">
                <div className="animate-scale-in min-w-[160px] rounded-lg border border-zinc-800 bg-zinc-900 p-2 shadow-xl">
                  <Link
                    href="/content/all"
                    className="block rounded-md px-3 py-2 text-sm text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-white"
                  >
                    all content
                  </Link>
                  <Link
                    href="/content/engineering"
                    className="block rounded-md px-3 py-2 text-sm text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-white"
                  >
                    engineering
                  </Link>
                  <Link
                    href="/content/research"
                    className="block rounded-md px-3 py-2 text-sm text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-white"
                  >
                    research
                  </Link>
                  <Link
                    href="/content/policy"
                    className="block rounded-md px-3 py-2 text-sm text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-white"
                  >
                    policy
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Search & Mobile Menu */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsSearchOpen(true)}
              className="flex items-center gap-2 text-sm text-zinc-400 transition-colors hover:text-white"
              aria-label="Search"
            >
              <span className="hidden sm:inline">search</span>
              <span className="text-zinc-500">_/_</span>
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="flex h-8 w-8 items-center justify-center text-zinc-400 md:hidden"
              aria-label="Menu"
            >
              <div className="relative h-4 w-5">
                <span
                  className={`absolute left-0 top-0 h-0.5 w-full bg-current transition-all duration-300 ${
                    mobileMenuOpen ? 'top-1.5 rotate-45' : ''
                  }`}
                />
                <span
                  className={`absolute left-0 top-1.5 h-0.5 w-full bg-current transition-opacity duration-300 ${
                    mobileMenuOpen ? 'opacity-0' : ''
                  }`}
                />
                <span
                  className={`absolute left-0 top-3 h-0.5 w-full bg-current transition-all duration-300 ${
                    mobileMenuOpen ? 'top-1.5 -rotate-45' : ''
                  }`}
                />
              </div>
            </button>
          </div>
        </nav>

        {/* Mobile Menu */}
        <div
          className={`absolute left-0 right-0 top-full border-b border-zinc-800 bg-[#0a0a0a] transition-all duration-300 md:hidden ${
            mobileMenuOpen
              ? 'visible opacity-100'
              : 'invisible opacity-0'
          }`}
        >
          <div className="flex flex-col gap-4 p-6">
            <Link href="/about" className="text-lg text-zinc-300" onClick={() => setMobileMenuOpen(false)}>
              about
            </Link>
            <Link href="/team" className="text-lg text-zinc-300" onClick={() => setMobileMenuOpen(false)}>
              team
            </Link>
            <Link href="/portfolio" className="text-lg text-zinc-300" onClick={() => setMobileMenuOpen(false)}>
              portfolio
            </Link>
            <Link href="/content/all" className="text-lg text-zinc-300" onClick={() => setMobileMenuOpen(false)}>
              content
            </Link>
          </div>
        </div>
      </header>

      {/* Search Overlay */}
      {isSearchOpen && (
        <div
          className="fixed inset-0 z-[60] bg-[#0a0a0a]"
          onClick={() => setIsSearchOpen(false)}
        >
          <div
            className="mx-auto max-w-4xl px-6 pt-20"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-8 flex items-center justify-between">
              <span className="text-sm text-zinc-500">Search</span>
              <button
                onClick={() => setIsSearchOpen(false)}
                className="text-sm text-zinc-500 hover:text-white"
              >
                close
              </button>
            </div>
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Type to search..."
                className="w-full border-b-2 border-zinc-800 bg-transparent py-4 text-3xl font-light text-white placeholder-zinc-600 focus:border-indigo-500 focus:outline-none"
                autoFocus
              />
            </div>
            {searchQuery && (
              <div className="mt-8 animate-fade-in">
                <p className="text-sm text-zinc-500">
                  No matches found for "{searchQuery}"
                </p>
                <p className="mt-2 text-sm text-zinc-600">
                  Double check your spelling or try a different search term.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
