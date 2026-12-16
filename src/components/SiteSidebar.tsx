'use client';

import { useState } from 'react';
import Link from 'next/link';

export interface CategoryCount {
  code: string;
  label: string;
  count: number;
}

const CATEGORY_LABELS: Record<string, string> = {
  MGMT: 'Management',
  SESS: 'Systems Engineering',
  NDTI: 'Test & Inspection',
  IPSC: 'Software & IP',
  SAFT: 'System Safety',
  QCIC: 'Quality Control',
  PSSS: 'Provisioning & Support',
  ILSS: 'Integrated Logistics',
  ADMN: 'Administrative',
  FNCL: 'Financial & Cost',
  TMSS: 'Technical Manuals',
  FACR: 'Facilities & MILCON',
  PACK: 'Packaging & PHS&T',
  ENVR: 'Environmental',
  EMCS: 'EMI / EMC',
  HFAC: 'Human Factors',
  MISC: 'Miscellaneous',
};

export function getCategoryLabel(code: string): string {
  return CATEGORY_LABELS[code] || code;
}

interface Props {
  categories?: CategoryCount[];
  totalCount?: number;
  activeFilter?: string | null;
  onSelectFilter?: (code: string | null) => void;
  mobileOpen?: boolean;
  onCloseMobile?: () => void;
}

export default function SiteSidebar({
  categories = [],
  totalCount,
  activeFilter = null,
  onSelectFilter,
  mobileOpen = false,
  onCloseMobile,
}: Props) {
  const [collapsed, setCollapsed] = useState(false);

  const popularCats = categories.length
    ? categories
    : Object.entries(CATEGORY_LABELS)
        .slice(0, 10)
        .map(([code, label]) => ({ code, label, count: 0 }));

  return (
    <>
      {/* Desktop re-expand button */}
      {collapsed && (
        <button
          type="button"
          onClick={() => setCollapsed(false)}
          aria-label="Expand sidebar"
          title="Expand navigation sidebar"
          className="no-print hidden lg:inline-flex fixed left-3 top-[7.25rem] z-30 h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white/90 text-slate-600 shadow-xs hover:border-emerald-500/60 hover:text-emerald-600 dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-300 transition-colors cursor-pointer"
        >
          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <path d="M9 3v18M13 9l3 3-3 3" />
          </svg>
        </button>
      )}

      <aside
        className={`no-print fixed inset-y-0 left-0 z-50 w-72 border-r border-slate-200/80 bg-white pt-4 pb-10 transition-transform duration-200 dark:border-slate-800/80 dark:bg-[#0b0f14] lg:sticky lg:top-[6.25rem] lg:z-0 lg:h-[calc(100vh-6.25rem)] lg:w-[17.5rem] lg:shrink-0 lg:border-r lg:border-slate-200/60 dark:lg:border-slate-800/60 lg:bg-transparent lg:pt-5 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        } ${collapsed ? 'lg:hidden' : ''}`}
      >
        {/* Mobile header */}
        <div className="flex items-center justify-between px-4 pb-3 border-b border-slate-200 dark:border-slate-800 lg:hidden">
          <span className="text-sm font-semibold text-slate-900 dark:text-white">DID Categories</span>
          <button
            type="button"
            onClick={onCloseMobile}
            className="rounded-md p-1 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Desktop header */}
        <div className="hidden lg:flex items-center justify-between pr-3 pb-3 mb-2 border-b border-slate-100 dark:border-slate-800/70">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Navigation</span>
          <button
            type="button"
            onClick={() => setCollapsed(true)}
            title="Collapse sidebar"
            aria-label="Collapse sidebar"
            className="inline-flex h-6 w-6 items-center justify-center rounded text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200 transition-colors cursor-pointer"
          >
            <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <path d="M9 3v18M15 15l-3-3 3-3" />
            </svg>
          </button>
        </div>

        <nav className="df-scroll h-[calc(100%-2.5rem)] overflow-y-auto px-3 py-3 lg:py-0 lg:pr-3 lg:pl-0 space-y-6">
          {/* Functional Areas */}
          <div>
            <div className="mb-2 px-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              DID Functional Areas
            </div>
            <ul className="space-y-0.5">
              <li>
                {onSelectFilter ? (
                  <button
                    type="button"
                    onClick={() => {
                      onSelectFilter(null);
                      onCloseMobile?.();
                    }}
                    className={`w-full flex items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-[13px] transition-colors cursor-pointer ${
                      activeFilter === null
                        ? 'bg-emerald-50/90 font-medium text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300'
                        : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/50 dark:hover:text-slate-100'
                    }`}
                  >
                    <span>All Data Item Descriptions</span>
                    {totalCount ? (
                      <span className="font-mono text-[10px] text-slate-400">{totalCount.toLocaleString()}</span>
                    ) : null}
                  </button>
                ) : (
                  <Link
                    href="/"
                    className="flex items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-[13px] text-slate-600 hover:bg-slate-100/80 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/50 dark:hover:text-slate-100"
                  >
                    <span>← Back to All DIDs</span>
                  </Link>
                )}
              </li>

              {popularCats.map((cat) => {
                const isAct = activeFilter === cat.code;
                return (
                  <li key={cat.code}>
                    {onSelectFilter ? (
                      <button
                        type="button"
                        onClick={() => {
                          onSelectFilter(isAct ? null : cat.code);
                          onCloseMobile?.();
                        }}
                        className={`w-full flex items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-[13px] transition-colors cursor-pointer ${
                          isAct
                            ? 'bg-emerald-50/90 font-medium text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300'
                            : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/50 dark:hover:text-slate-100'
                        }`}
                      >
                        <span className="flex items-center gap-2 truncate">
                          <span className="font-mono text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                            {cat.code}
                          </span>
                          <span className="truncate">{cat.label !== cat.code ? cat.label : ''}</span>
                        </span>
                        {cat.count > 0 && (
                          <span className="shrink-0 font-mono text-[10px] text-slate-400">{cat.count}</span>
                        )}
                      </button>
                    ) : (
                      <Link
                        href={`/?cat=${cat.code}`}
                        className="flex items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-[13px] text-slate-600 hover:bg-slate-100/80 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/50 dark:hover:text-slate-100"
                      >
                        <span className="flex items-center gap-2 truncate">
                          <span className="font-mono text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                            {cat.code}
                          </span>
                          <span className="truncate">{cat.label !== cat.code ? cat.label : ''}</span>
                        </span>
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Sister Site: WorkStatement.com */}
          <div>
            <div className="mb-2 px-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Sister Site · WorkStatement
            </div>
            <ul className="space-y-0.5 text-[13px]">
              <li>
                <a
                  href="https://workstatement.com/templates"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-lg px-2.5 py-1.5 text-slate-600 hover:bg-slate-100/80 hover:text-emerald-700 dark:text-slate-400 dark:hover:bg-slate-800/50 dark:hover:text-emerald-400"
                >
                  <span>SOO / SOW / PWS Templates</span>
                  <span className="text-[11px] opacity-60">↗</span>
                </a>
              </li>
              <li>
                <a
                  href="https://workstatement.com/wbs-881f"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-lg px-2.5 py-1.5 text-slate-600 hover:bg-slate-100/80 hover:text-emerald-700 dark:text-slate-400 dark:hover:bg-slate-800/50 dark:hover:text-emerald-400"
                >
                  <span>MIL-STD-881F WBS Overlay</span>
                  <span className="text-[11px] opacity-60">↗</span>
                </a>
              </li>
              <li>
                <a
                  href="https://workstatement.com/pathways"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-lg px-2.5 py-1.5 text-slate-600 hover:bg-slate-100/80 hover:text-emerald-700 dark:text-slate-400 dark:hover:bg-slate-800/50 dark:hover:text-emerald-400"
                >
                  <span>AAF Pathways (MCA · MTA)</span>
                  <span className="text-[11px] opacity-60">↗</span>
                </a>
              </li>
              <li>
                <a
                  href="https://workstatement.com/builder#linter"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-lg px-2.5 py-1.5 text-slate-600 hover:bg-slate-100/80 hover:text-emerald-700 dark:text-slate-400 dark:hover:bg-slate-800/50 dark:hover:text-emerald-400"
                >
                  <span>Zero-Egress .docx Linter</span>
                  <span className="text-[11px] opacity-60">↗</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Project Info */}
          <div>
            <div className="mb-2 px-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Resources
            </div>
            <ul className="space-y-0.5 text-[13px]">
              <li>
                <Link href="/about" className="block rounded-lg px-2.5 py-1.5 text-slate-600 hover:bg-slate-100/80 dark:text-slate-400 dark:hover:bg-slate-800/50">
                  About DIDfinder
                </Link>
              </li>
              <li>
                <Link href="/disclaimer" className="block rounded-lg px-2.5 py-1.5 text-slate-600 hover:bg-slate-100/80 dark:text-slate-400 dark:hover:bg-slate-800/50">
                  Unofficial Disclaimer
                </Link>
              </li>
              <li>
                <a
                  href="https://assist.dla.mil"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-lg px-2.5 py-1.5 text-slate-600 hover:bg-slate-100/80 dark:text-slate-400 dark:hover:bg-slate-800/50"
                >
                  <span>Official ASSIST Database</span>
                  <span className="text-[11px] opacity-60">↗</span>
                </a>
              </li>
            </ul>
          </div>
        </nav>
      </aside>

      {/* Mobile backdrop */}
      {mobileOpen && (
        <div
          onClick={onCloseMobile}
          className="no-print fixed inset-0 z-40 bg-slate-950/40 backdrop-blur-xs lg:hidden"
        />
      )}
    </>
  );
}
