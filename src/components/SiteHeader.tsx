'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

interface Props {
  onFocusSearch?: () => void;
  onOpenMobileMenu?: () => void;
}

export default function SiteHeader({ onFocusSearch, onOpenMobileMenu }: Props) {
  const pathname = usePathname();
  const router = useRouter();

  const toggleTheme = () => {
    const isDark = document.documentElement.classList.toggle('dark');
    try {
      localStorage.setItem('df-theme', isDark ? 'dark' : 'light');
    } catch {}
  };

  const handleSearchClick = () => {
    if (onFocusSearch) {
      onFocusSearch();
    } else {
      router.push('/#search');
    }
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (onFocusSearch) onFocusSearch();
        else router.push('/#search');
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onFocusSearch, router]);

  const tabs = [
    { label: 'Browse DIDs', href: '/', active: pathname === '/' || pathname.startsWith('/did/') },
    { label: 'About', href: '/about', active: pathname === '/about' },
    { label: 'Disclaimer', href: '/disclaimer', active: pathname === '/disclaimer' },
  ];

  return (
    <header className="no-print sticky top-0 z-40 w-full border-b border-slate-200/80 bg-white/85 backdrop-blur-md dark:border-slate-800/80 dark:bg-[#0b0f14]/85">
      <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Left: Mobile drawer + Brand */}
        <div className="flex items-center gap-3">
          {onOpenMobileMenu && (
            <button
              type="button"
              onClick={onOpenMobileMenu}
              aria-label="Open navigation menu"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 text-slate-600 hover:bg-slate-100 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800 lg:hidden cursor-pointer"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          )}

          <Link href="/" className="flex items-center gap-2.5 group">
            <img
              src="/DID_Registry_Icon.svg"
              alt=""
              className="h-6 w-6 rounded-md transition-opacity group-hover:opacity-85"
            />
            <span className="font-semibold tracking-tight text-slate-900 dark:text-white text-[15.5px]">
              didfinder<span className="text-emerald-600 dark:text-emerald-400">.com</span>
            </span>
          </Link>
        </div>

        {/* Center: Mintlify-style Search Trigger */}
        <div className="hidden md:flex flex-1 max-w-sm justify-center">
          <button
            type="button"
            onClick={handleSearchClick}
            className="flex w-full items-center justify-between gap-2 rounded-lg border border-slate-200/90 bg-slate-50/80 px-3 py-1.5 text-sm text-slate-500 hover:border-slate-300 hover:bg-slate-100/80 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-400 dark:hover:border-slate-700 transition-colors cursor-pointer"
          >
            <span className="flex items-center gap-2">
              <svg className="h-3.5 w-3.5 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
              <span>Search 1,196 DIDs, titles, instructions…</span>
            </span>
            <kbd className="rounded border border-slate-200 bg-white px-1.5 py-0.5 font-mono text-[10px] font-medium text-slate-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400">
              ⌘K
            </kbd>
          </button>
        </div>

        {/* Right: Sister Site Badge + Dark Mode Toggle */}
        <div className="flex items-center gap-2">
          <a
            href="https://workstatement.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[11px] font-semibold text-slate-700 hover:border-emerald-500/50 hover:text-emerald-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-emerald-400 transition-colors"
            title="Visit sister site WorkStatement.com"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            <span>WorkStatement.com ↗</span>
          </a>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 text-slate-600 hover:bg-slate-100 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <svg className="h-4 w-4 hidden dark:block" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
            </svg>
            <svg className="h-4 w-4 block dark:hidden" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
            </svg>
          </button>
        </div>
      </div>

      {/* Secondary Mintlify-style Tab Strip */}
      <div className="border-t border-slate-200/70 dark:border-slate-800/70">
        <nav aria-label="Primary sections" className="mx-auto flex max-w-[1440px] items-center gap-6 overflow-x-auto px-4 sm:px-6 lg:px-8 text-[13.5px] font-medium">
          {tabs.map((tab) => (
            <Link
              key={tab.href}
              href={tab.href}
              className={`relative py-2.5 whitespace-nowrap transition-colors ${
                tab.active
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
              }`}
            >
              {tab.label}
              {tab.active && (
                <span className="absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-emerald-600 dark:bg-emerald-400" />
              )}
            </Link>
          ))}
          <a
            href="https://workstatement.com/dids"
            target="_blank"
            rel="noopener noreferrer"
            className="relative py-2.5 whitespace-nowrap text-slate-500 hover:text-emerald-600 dark:text-slate-400 dark:hover:text-emerald-400 transition-colors"
          >
            CDRL Tailoring Guide ↗
          </a>
          <a
            href="https://github.com/gfranistaken/did-data"
            target="_blank"
            rel="noopener noreferrer"
            className="relative py-2.5 whitespace-nowrap text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 transition-colors"
          >
            GitHub Data ↗
          </a>
        </nav>
      </div>
    </header>
  );
}
