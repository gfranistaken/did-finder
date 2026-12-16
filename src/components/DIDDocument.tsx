'use client';

import { useState } from 'react';
import Link from 'next/link';
import type { DIDDocument as DIDDocumentData } from '@/lib/types';
import Requirement from './Requirement';
import MetaPair from './MetaPair';
import ExportDropdown from './ExportDropdown';
import SiteHeader from './SiteHeader';
import SiteSidebar from './SiteSidebar';

function formatDate(d: string): string {
  if (!d) return '';
  return new Date(d + 'T00:00:00').toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 border-b border-slate-200/80 dark:border-slate-800 pb-2 mb-4">
      {children}
    </h2>
  );
}

interface Props {
  did: DIDDocumentData;
}

export default function DIDDocument({ did }: Props) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50/70 text-slate-900 dark:bg-[#0b0f14] dark:text-slate-100">
      <SiteHeader onOpenMobileMenu={() => setMobileOpen(true)} />

      <div className="mx-auto flex w-full max-w-[1440px] flex-1 gap-8 px-4 sm:px-6 lg:px-8">
        <SiteSidebar mobileOpen={mobileOpen} onCloseMobile={() => setMobileOpen(false)} />

        <main className="min-w-0 flex-1 py-6 lg:py-8 max-w-4xl">
          {/* Top Action Bar */}
          <div className="no-print mb-5 flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-emerald-600 dark:text-slate-400 dark:hover:text-emerald-400 transition-colors"
            >
              <span>← Back to DID Registry</span>
            </Link>

            <div className="flex items-center gap-2">
              <a
                href={`https://github.com/gfranistaken/did-data/blob/master/dids/${(did._filename ?? `${did.document_number} ${did.title}.json`).split('/').map(encodeURIComponent).join('/')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 transition-colors"
              >
                <svg width="13" height="13" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
                </svg>
                <span>JSON Source</span>
              </a>
              <ExportDropdown did={did} />
            </div>
          </div>

          {/* Sister Site Callout */}
          <div className="no-print mb-5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-500/25 bg-emerald-50/40 px-4 py-2.5 text-xs text-emerald-950 dark:border-emerald-800/50 dark:bg-emerald-950/20 dark:text-emerald-200">
            <span>
              <strong>Writing a SOW / PWS with {did.document_number}?</strong> Get DD Form 1423 Block 16 tailoring &amp; MIL-STD-881F templates on our sister site.
            </span>
            <a
              href="https://workstatement.com/dids"
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 font-mono font-semibold text-emerald-700 hover:underline dark:text-emerald-400"
            >
              WorkStatement.com ↗
            </a>
          </div>

          {/* Main Document Sheet (elevated tactile paper) */}
          <article className="print-doc did-doc-body rounded-2xl border border-slate-200/90 bg-white shadow-sm ring-1 ring-slate-900/[0.03] dark:border-slate-700/70 dark:bg-[#151b23] dark:shadow-lg text-sm leading-relaxed text-slate-800 dark:text-slate-200">
            {/* Header */}
            <div className="mb-10">
              <div className="inline-block rounded-md bg-emerald-50 px-2.5 py-1 font-mono text-xs font-bold text-emerald-700 border border-emerald-200/80 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800/70 mb-3">
                {did.document_number}
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white leading-snug">
                {did.title}
              </h1>
              {did.summary && (
                <p className="mt-3 text-base text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl">
                  {did.summary}
                </p>
              )}
            </div>

            {/* Metadata Grid */}
            <div className="no-print grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-5 py-6 border-y border-slate-200/80 dark:border-slate-800 mb-8">
              <MetaPair label="Approval Date" value={formatDate(did.approval_date)} />
              <MetaPair label="AMSC Number" value={did.amsc_number} />
              <MetaPair label="Preparing Activity" value={did.preparing_activity} />
              <MetaPair label="Project Number" value={did.project_number} />
              <MetaPair label="OPR" value={did.office_of_primary_responsibility} />
              <MetaPair label="DTIC Applicable" value={did.dtic_applicable} />
              <MetaPair label="GIDEP Applicable" value={did.gidep_applicable} />
              <MetaPair label="Limitation" value={did.limitation} />
              <MetaPair label="Applicable Forms" value={did.applicable_forms} />
              <MetaPair label="Approval Limitation" value={did.approval_limitation} />
              <MetaPair label="Form Version" value={did.form_version} />
              <MetaPair label="DID Format" value={did.did_format} />
              <MetaPair
                label="963C Compliant"
                value={did['963c_compliant'] === true ? 'Yes' : did['963c_compliant'] === false ? 'No' : undefined}
              />
            </div>

            {/* Distribution Statement */}
            <div className="mb-8 rounded-r-lg border-l-2 border-emerald-500 bg-emerald-50/50 dark:bg-emerald-950/25 px-4 py-3 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              {did.distribution_statement || '—'}
            </div>

            {/* Supersedes & Related */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2">Supersedes</div>
                {did.supersedes && did.supersedes.length > 0 ? (
                  <div className="flex flex-wrap gap-1.5">
                    {did.supersedes.map((s) => (
                      <span key={s} className="rounded bg-slate-100 dark:bg-slate-800 px-2 py-0.5 font-mono text-xs text-slate-700 dark:text-slate-300">
                        {s}
                      </span>
                    ))}
                  </div>
                ) : (
                  <span className="text-xs text-slate-400">—</span>
                )}
              </div>
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2">Related DIDs</div>
                {did.related_dids && did.related_dids.length > 0 ? (
                  <div className="flex flex-wrap gap-1.5">
                    {did.related_dids.map((r) => (
                      <span key={r} className="rounded bg-slate-100 dark:bg-slate-800 px-2 py-0.5 font-mono text-xs text-slate-700 dark:text-slate-300">
                        {r}
                      </span>
                    ))}
                  </div>
                ) : (
                  <span className="text-xs text-slate-400">—</span>
                )}
              </div>
            </div>

            {/* Description & Purpose */}
            <section className="mb-10">
              <SectionLabel>Description &amp; Purpose</SectionLabel>
              <div className="space-y-3 text-slate-700 dark:text-slate-300">
                {did.description_purpose
                  ? did.description_purpose.split('\n').filter(Boolean).map((para, i) => <p key={i}>{para}</p>)
                  : <span className="text-slate-400">—</span>}
              </div>
            </section>

            {/* Application & Interrelationship */}
            <section className="mb-10">
              <SectionLabel>Application &amp; Interrelationship</SectionLabel>
              <div className="space-y-3 text-slate-700 dark:text-slate-300">
                {did.application_interrelationship
                  ? did.application_interrelationship.split('\n').filter(Boolean).map((para, i) => <p key={i}>{para}</p>)
                  : <span className="text-slate-400">—</span>}
              </div>
            </section>

            {/* Use & Relationship */}
            <section className="mb-10">
              <SectionLabel>Use &amp; Relationship</SectionLabel>
              <div className="space-y-3 text-slate-700 dark:text-slate-300">
                {did.use_relationship
                  ? did.use_relationship.split('\n').filter(Boolean).map((para, i) => <p key={i}>{para}</p>)
                  : <span className="text-slate-400">—</span>}
              </div>
            </section>

            {/* Preparation Instructions */}
            <section className="mb-10">
              <SectionLabel>Preparation Instructions</SectionLabel>
              <div className="text-slate-800 dark:text-slate-200">
                {did.preparation_instructions.map((req) => (
                  <Requirement key={req.number} req={req} depth={0} />
                ))}
              </div>
            </section>

            {/* References */}
            <section className="mb-10">
              <SectionLabel>References</SectionLabel>
              <div className="space-y-1.5 text-slate-700 dark:text-slate-300">
                {did.references && did.references.length > 0 ? (
                  did.references.map((ref, i) => (
                    <p key={i}>
                      {ref.label}{' '}
                      <a
                        href={ref.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-emerald-600 hover:underline dark:text-emerald-400 break-all"
                      >
                        {ref.url}
                      </a>
                    </p>
                  ))
                ) : (
                  <span className="text-slate-400">—</span>
                )}
              </div>
            </section>

            {/* Figures */}
            {did.figures && did.figures.length > 0 && (
              <section className="mb-10">
                <SectionLabel>Figures</SectionLabel>
                <div className="space-y-8">
                  {did.figures.map((fig) => (
                    <figure key={fig.number}>
                      {fig.image_data && (
                        <img
                          src={fig.image_data}
                          alt={`Figure ${fig.number}: ${fig.caption}`}
                          className="max-w-full h-auto rounded-lg border border-slate-200 dark:border-slate-700 bg-white"
                        />
                      )}
                      <figcaption className="mt-2 text-center text-xs italic text-slate-500">
                        <strong className="not-italic text-slate-700 dark:text-slate-300">Figure {fig.number}.</strong> {fig.caption}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </section>
            )}

            {/* Appendices */}
            {did.appendix_pages && did.appendix_pages.length > 0 && (
              <section className="mb-10">
                <SectionLabel>Appendices</SectionLabel>
                <div className="space-y-8">
                  {did.appendix_pages.map((appendix, i) => (
                    <figure key={i}>
                      {appendix.image_data && (
                        <img
                          src={appendix.image_data}
                          alt={appendix.label}
                          className="max-w-full h-auto rounded-lg border border-slate-200 dark:border-slate-700 bg-white"
                        />
                      )}
                      <figcaption className="mt-2 text-center text-xs text-slate-500">
                        {appendix.label}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </section>
            )}

            {/* Document Footer */}
            <div className="pt-6 border-t border-slate-200/80 dark:border-slate-800 flex flex-wrap justify-between items-center gap-2 text-xs text-slate-400">
              <span className="font-mono">Schema v{did._schema_version}</span>
              <span>
                Community-maintained · Verify against{' '}
                <a href="https://assist.dla.mil" target="_blank" rel="noopener noreferrer" className="text-emerald-600 dark:text-emerald-400 hover:underline">
                  ASSIST
                </a>
              </span>
            </div>
          </article>

          {/* Site Footer */}
          <footer className="no-print mt-12 border-t border-slate-200/70 pt-6 text-xs text-slate-500 dark:border-slate-800/70 dark:text-slate-400 flex flex-wrap items-center justify-between gap-3">
            <span>DIDfinder.com — Sister site to <a href="https://workstatement.com" target="_blank" rel="noopener noreferrer" className="text-emerald-600 dark:text-emerald-400 hover:underline">WorkStatement.com</a></span>
            <div className="flex items-center gap-4">
              <Link href="/about" className="hover:text-emerald-600 dark:hover:text-emerald-400">About</Link>
              <Link href="/disclaimer" className="hover:text-emerald-600 dark:hover:text-emerald-400">Disclaimer</Link>
              <a href="https://assist.dla.mil" target="_blank" rel="noopener noreferrer" className="hover:text-emerald-600 dark:hover:text-emerald-400">ASSIST ↗</a>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}
