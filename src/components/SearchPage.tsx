'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import type { DIDSummary, SearchIndex } from '@/lib/types';
import { searchDIDs } from '@/lib/search';
import SiteHeader from './SiteHeader';
import SiteSidebar, { getCategoryLabel, type CategoryCount } from './SiteSidebar';

interface Props {
  dids: DIDSummary[];
}

function didType(documentNumber: string): string {
  return documentNumber.split('-')[1] ?? '';
}

export default function SearchPage({ dids }: Props) {
  const [query, setQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [visibleLimit, setVisibleLimit] = useState(100);
  const inputRef = useRef<HTMLInputElement>(null);

  // Support deep-links like /?cat=MGMT or /?q=DI-MGMT-81334D
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const cat = params.get('cat');
    const q = params.get('q');
    if (cat) setActiveFilter(cat.toUpperCase());
    if (q) {
      ensureIndex();
      setQuery(q);
    }
  }, []);

  // Full-text index fetched lazily on first keystroke
  const [index, setIndex] = useState<SearchIndex | null>(null);
  const indexRequested = useRef(false);
  const ensureIndex = () => {
    if (indexRequested.current) return;
    indexRequested.current = true;
    fetch('/search-index.json')
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`${r.status}`))))
      .then(setIndex)
      .catch(() => {
        indexRequested.current = false;
      });
  };

  // Compute sorted functional areas with counts for sidebar
  const categories: CategoryCount[] = useMemo(() => {
    const counts = new Map<string, number>();
    for (const d of dids) {
      const code = didType(d.document_number);
      if (code) counts.set(code, (counts.get(code) || 0) + 1);
    }
    return Array.from(counts.entries())
      .map(([code, count]) => ({ code, label: getCategoryLabel(code), count }))
      .sort((a, b) => b.count - a.count);
  }, [dids]);

  const hasQuery = query.length >= 2;
  const searched = hasQuery ? searchDIDs(query, dids, index) : dids;
  const results = activeFilter
    ? searched.filter((d) => didType(d.document_number) === activeFilter)
    : searched;

  const displayed = results.slice(0, visibleLimit);

  const focusSearch = () => {
    inputRef.current?.focus();
    inputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900 dark:bg-[#0b0f14] dark:text-slate-100">
      <SiteHeader
        onFocusSearch={focusSearch}
        onOpenMobileMenu={() => setMobileOpen(true)}
      />

      <div className="mx-auto flex w-full max-w-[1440px] flex-1 gap-8 px-4 sm:px-6 lg:px-8">
        <SiteSidebar
          categories={categories}
          totalCount={dids.length}
          activeFilter={activeFilter}
          onSelectFilter={(c) => {
            setActiveFilter(c);
            setVisibleLimit(100);
          }}
          mobileOpen={mobileOpen}
          onCloseMobile={() => setMobileOpen(false)}
        />

        <main className="min-w-0 flex-1 py-8 lg:py-10 max-w-5xl">
          {/* Hero Header */}
          <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            Open-Source DoW / DoD ASSIST Repository · {dids.length.toLocaleString()} Machine-Readable DIDs
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            Data Item Description (DID) Registry
          </h1>
          <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-400 max-w-2xl">
            Full-text search across document numbers, titles, and preparation instructions—structured in open JSON and exportable to PDF. Pair with{' '}
            <a
              href="https://workstatement.com/dids"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-emerald-600 hover:underline dark:text-emerald-400"
            >
              WorkStatement.com ↗
            </a>{' '}
            for DD Form 1423 Block 16 tailoring &amp; SOW/PWS templates.
          </p>

          {/* Search Bar */}
          <div id="search" className="mt-6">
            <div className="relative flex items-center rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-xs focus-within:border-emerald-500 focus-within:ring-2 focus-within:ring-emerald-500/20 dark:border-slate-800 dark:bg-slate-900/70 transition-all">
              <svg className="h-4 w-4 text-slate-400 shrink-0 mr-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
              <input
                ref={inputRef}
                type="text"
                placeholder="Search by DID number, title, or preparation instruction (e.g., DI-MGMT-81334D, TDP, IPMDAR, safety)…"
                value={query}
                onChange={(e) => {
                  ensureIndex();
                  setQuery(e.target.value);
                  setVisibleLimit(100);
                }}
                autoFocus
                className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none dark:text-slate-100"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="ml-2 rounded-md px-1.5 py-0.5 text-xs font-medium text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 cursor-pointer"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          {/* Quick Category Pills (Mobile + Top Summary) */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="font-mono font-semibold text-slate-500 dark:text-slate-400">
                {results.length.toLocaleString()} {results.length === 1 ? 'DID' : 'DIDs'}
              </span>
              {activeFilter && (
                <button
                  type="button"
                  onClick={() => setActiveFilter(null)}
                  className="inline-flex items-center gap-1 rounded-full border border-emerald-500/40 bg-emerald-50 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 cursor-pointer"
                >
                  <span>{activeFilter} · {getCategoryLabel(activeFilter)}</span>
                  <span>×</span>
                </button>
              )}
            </div>
            <span className="text-[11px] text-slate-400">
              {index ? 'Full-text index loaded ✓' : 'Type 2+ chars to search full preparation instructions'}
            </span>
          </div>

          {/* Results Table / List */}
          <div className="mt-4 overflow-hidden rounded-xl border border-slate-200/90 bg-white dark:border-slate-800 dark:bg-slate-900/40">
            <div className="divide-y divide-slate-100 dark:divide-slate-800/70">
              {displayed.map((did) => (
                <Link
                  key={did.slug}
                  href={`/did/${did.slug}`}
                  className="group flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5 sm:gap-4 px-4 py-3 hover:bg-emerald-50/40 dark:hover:bg-emerald-950/20 transition-colors"
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4 min-w-0">
                    <span className="shrink-0 font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-400 sm:w-36">
                      {did.document_number}
                    </span>
                    <span className="text-sm font-medium text-slate-900 group-hover:text-emerald-700 dark:text-slate-100 dark:group-hover:text-emerald-300 truncate">
                      {did.title}
                    </span>
                  </div>
                  <span className="shrink-0 font-mono text-[11px] text-slate-400">
                    {did.approval_date}
                  </span>
                </Link>
              ))}

              {results.length === 0 && (
                <div className="px-4 py-12 text-center text-sm text-slate-500">
                  No Data Item Descriptions found matching your filter.
                </div>
              )}
            </div>
          </div>

          {/* Load More */}
          {results.length > visibleLimit && (
            <div className="mt-4 text-center">
              <button
                type="button"
                onClick={() => setVisibleLimit((n) => n + 150)}
                className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 cursor-pointer"
              >
                Show more ({(results.length - visibleLimit).toLocaleString()} remaining)
              </button>
            </div>
          )}

          {/* Footer matching WorkStatement.com */}
          <footer className="mt-14 border-t border-slate-200/70 pt-6 text-xs text-slate-500 dark:border-slate-800/70 dark:text-slate-400 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="font-medium text-slate-600 dark:text-slate-300">
                DIDfinder.com — Open-Source Data Item Description Registry
              </span>
              <nav className="flex flex-wrap items-center gap-4">
                <a href="https://workstatement.com" target="_blank" rel="noopener noreferrer" className="hover:text-emerald-600 dark:hover:text-emerald-400">
                  WorkStatement.com ↗
                </a>
                <a href="https://assist.dla.mil" target="_blank" rel="noopener noreferrer" className="hover:text-emerald-600 dark:hover:text-emerald-400">
                  ASSIST ↗
                </a>
                <a href="/llms.txt" className="font-mono hover:text-emerald-600 dark:hover:text-emerald-400">llms.txt</a>
                <a href="/sitemap.xml" className="hover:text-emerald-600 dark:hover:text-emerald-400">Sitemap</a>
                <Link href="/about" className="hover:text-emerald-600 dark:hover:text-emerald-400">About</Link>
                <Link href="/disclaimer" className="hover:text-emerald-600 dark:hover:text-emerald-400">Disclaimer</Link>
              </nav>
            </div>
            <p className="text-[11px] leading-relaxed text-slate-400 dark:text-slate-500">
              Community-maintained — not an official U.S. government database. Always verify authoritative DID revisions against ASSIST prior to contractual use.
            </p>
          </footer>
        </main>
      </div>
    </div>
  );
}
