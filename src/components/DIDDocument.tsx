'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import type { DIDDocument as DIDDocumentData } from '@/lib/types';
import { getPrintDocumentTitle, getPrintFooterText } from '@/lib/export-pdf';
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
    <h2 className="m-0 text-[12px] font-semibold uppercase tracking-[0.04em] text-slate-400 dark:text-slate-500 print-section-label">
      {children}
    </h2>
  );
}

interface Props {
  did: DIDDocumentData;
  linkedSlugs?: Record<string, string>;
}

export default function DIDDocument({ did, linkedSlugs = {} }: Props) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [printFooter, setPrintFooter] = useState('');

  useEffect(() => {
    setPrintFooter(getPrintFooterText());
    let savedTitle: string | null = null;

    const handleBeforePrint = () => {
      setPrintFooter(getPrintFooterText());
      const pdfTitle = getPrintDocumentTitle(did);
      if (document.title !== pdfTitle) {
        savedTitle = document.title;
        document.title = pdfTitle;
      }
    };

    const handleAfterPrint = () => {
      if (savedTitle !== null) {
        document.title = savedTitle;
        savedTitle = null;
      }
    };

    window.addEventListener('beforeprint', handleBeforePrint);
    window.addEventListener('afterprint', handleAfterPrint);
    return () => {
      window.removeEventListener('beforeprint', handleBeforePrint);
      window.removeEventListener('afterprint', handleAfterPrint);
      if (savedTitle !== null) {
        document.title = savedTitle;
      }
    };
  }, [did]);

  return (
    <div className="print-page-shell min-h-screen flex flex-col bg-slate-50/70 text-slate-900 dark:bg-[#0b0f14] dark:text-slate-100">
      <SiteHeader onOpenMobileMenu={() => setMobileOpen(true)} />

      <div className="print-layout-container mx-auto flex w-full max-w-[1440px] flex-1 gap-8 px-4 sm:px-6 lg:px-8">
        <SiteSidebar mobileOpen={mobileOpen} onCloseMobile={() => setMobileOpen(false)} />

        <main className="print-main min-w-0 flex-1 py-6 lg:py-8 max-w-[1080px]">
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
                href={`/did/${did.slug}.md`}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 transition-colors"
                title="View clean Markdown version for AI & LLMs"
              >
                <span className="font-mono text-[11px] opacity-75">.md</span>
                <span>Markdown</span>
              </a>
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

          {/* Main Document Sheet (classic paper layout, wrapped for per-page print margins) */}
          <table className="print-frame-table w-full border-collapse">
            <thead className="print-page-spacer-top">
              <tr>
                <td><div className="print-spacer-top" /></td>
              </tr>
            </thead>
            <tbody className="print-frame-tbody">
              <tr className="print-frame-tr">
                <td className="print-frame-td">
          <article className="print-doc did-doc-body rounded-[3px] bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.04),0_2px_12px_rgba(0,0,0,0.03)] dark:border dark:border-slate-700/70 dark:bg-[#151b23] dark:shadow-lg text-[14.5px] leading-[1.72] text-slate-900 dark:text-slate-200">
            {/* Header */}
            <div className="mb-12">
              <div className="print-docnum font-mono text-[13px] font-medium tracking-[0.04em] text-emerald-700 dark:text-emerald-400 mb-3.5">
                {did.document_number}
              </div>
              <h1 className="m-0 max-w-[600px] text-[30px] font-semibold leading-[1.2] tracking-[-0.025em] text-slate-900 dark:text-white print-ink">
                {did.title}
              </h1>
              {did.summary && (
                <p className="mt-4 mb-0 max-w-[580px] text-[15.5px] font-normal leading-[1.65] text-slate-500 dark:text-slate-400 print-summary">
                  {did.summary}
                </p>
              )}
            </div>

            {/* Metadata Grid */}
            <div className="no-print grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-5 pt-7 pb-8 border-y border-slate-200/80 dark:border-slate-800 mb-10">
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
            <div
              className={`print-dist-banner mb-10 rounded-r-[4px] border-l-[3px] border-emerald-600 dark:border-emerald-400 bg-emerald-50/70 dark:bg-emerald-950/30 px-4 py-3 text-[13px] font-[450] leading-[1.6] ${
                did.distribution_statement
                  ? 'text-emerald-900 dark:text-emerald-200'
                  : 'text-slate-400 dark:text-slate-500'
              }`}
            >
              {did.distribution_statement || '—'}
            </div>

            {/* Supersedes & Related */}
            <div className="flex flex-wrap gap-12 mb-12">
              <div>
                <div className="text-[11px] font-medium tracking-[0.03em] text-slate-400 dark:text-slate-500 mb-2">
                  Supersedes
                </div>
                {did.supersedes && did.supersedes.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {did.supersedes.map((s) =>
                      linkedSlugs[s] ? (
                        <Link
                          key={s}
                          href={`/did/${linkedSlugs[s]}`}
                          className="print-chip rounded-[4px] bg-slate-100 hover:bg-emerald-50 hover:text-emerald-700 dark:bg-slate-800 dark:hover:bg-emerald-950/60 dark:hover:text-emerald-300 px-2.5 py-1 font-mono text-[12.5px] font-[450] text-slate-600 dark:text-slate-300 transition-colors"
                        >
                          {s}
                        </Link>
                      ) : (
                        <span
                          key={s}
                          className="print-chip rounded-[4px] bg-slate-100 dark:bg-slate-800 px-2.5 py-1 font-mono text-[12.5px] font-[450] text-slate-600 dark:text-slate-300"
                        >
                          {s}
                        </span>
                      )
                    )}
                  </div>
                ) : (
                  <span className="text-[13px] text-slate-400 dark:text-slate-500">—</span>
                )}
              </div>
              <div>
                <div className="text-[11px] font-medium tracking-[0.03em] text-slate-400 dark:text-slate-500 mb-2">
                  Related
                </div>
                {did.related_dids && did.related_dids.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {did.related_dids.map((r) =>
                      linkedSlugs[r] ? (
                        <Link
                          key={r}
                          href={`/did/${linkedSlugs[r]}`}
                          className="print-chip rounded-[4px] bg-slate-100 hover:bg-emerald-50 hover:text-emerald-700 dark:bg-slate-800 dark:hover:bg-emerald-950/60 dark:hover:text-emerald-300 px-2.5 py-1 font-mono text-[12.5px] font-[450] text-slate-600 dark:text-slate-300 transition-colors"
                        >
                          {r}
                        </Link>
                      ) : (
                        <span
                          key={r}
                          className="print-chip rounded-[4px] bg-slate-100 dark:bg-slate-800 px-2.5 py-1 font-mono text-[12.5px] font-[450] text-slate-600 dark:text-slate-300"
                        >
                          {r}
                        </span>
                      )
                    )}
                  </div>
                ) : (
                  <span className="text-[13px] text-slate-400 dark:text-slate-500">—</span>
                )}
              </div>
            </div>

            {/* Description & Purpose */}
            <section className="mb-12">
              <SectionLabel>Description &amp; Purpose</SectionLabel>
              <div className="mt-4 space-y-3 text-[14.5px] text-slate-600 dark:text-slate-300 print-body-text">
                {did.description_purpose
                  ? did.description_purpose.split('\n').filter(Boolean).map((para, i) => <p key={i} className="m-0">{para}</p>)
                  : <span className="text-slate-400 dark:text-slate-500">—</span>}
              </div>
            </section>

            {/* Application & Interrelationship */}
            <section className="mb-12">
              <SectionLabel>Application &amp; Interrelationship</SectionLabel>
              <div className="mt-4 space-y-3 text-[14.5px] text-slate-600 dark:text-slate-300 print-body-text">
                {did.application_interrelationship
                  ? did.application_interrelationship.split('\n').filter(Boolean).map((para, i) => <p key={i} className="m-0">{para}</p>)
                  : <span className="text-slate-400 dark:text-slate-500">—</span>}
              </div>
            </section>

            {/* Use & Relationship */}
            <section className="mb-12">
              <SectionLabel>Use &amp; Relationship</SectionLabel>
              <div className="mt-4 space-y-3 text-[14.5px] text-slate-600 dark:text-slate-300 print-body-text">
                {did.use_relationship
                  ? did.use_relationship.split('\n').filter(Boolean).map((para, i) => <p key={i} className="m-0">{para}</p>)
                  : <span className="text-slate-400 dark:text-slate-500">—</span>}
              </div>
            </section>

            {/* Preparation Instructions */}
            <section className="mb-12">
              <SectionLabel>Preparation Instructions</SectionLabel>
              <div className="text-slate-900 dark:text-slate-200">
                {did.preparation_instructions.map((req) => (
                  <Requirement key={req.number} req={req} depth={0} />
                ))}
              </div>
            </section>

            {/* References */}
            <section className="mb-12">
              <SectionLabel>References</SectionLabel>
              <div className="mt-4 space-y-1.5 text-[14px] text-slate-600 dark:text-slate-300 print-body-text">
                {did.references && did.references.length > 0 ? (
                  did.references.map((ref, i) => (
                    <p key={i} className="m-0">
                      {ref.label}{' '}
                      <a
                        href={ref.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-emerald-700 hover:underline dark:text-emerald-400 break-all print-link"
                      >
                        {ref.url}
                      </a>
                    </p>
                  ))
                ) : (
                  <span className="text-slate-400 dark:text-slate-500">—</span>
                )}
              </div>
            </section>

            {/* Figures */}
            {did.figures && did.figures.length > 0 && (
              <section className="mb-12">
                <SectionLabel>Figures</SectionLabel>
                <div className="mt-6 flex flex-col gap-10">
                  {did.figures.map((fig) => (
                    <figure key={fig.number} className="m-0">
                      {fig.image_data && (
                        <img
                          src={fig.image_data}
                          alt={`Figure ${fig.number}: ${fig.caption}`}
                          className="block max-w-full h-auto rounded-[4px] border border-slate-200 dark:border-slate-700 bg-white"
                        />
                      )}
                      <figcaption className="mt-2.5 text-center text-[13px] italic text-slate-500 dark:text-slate-400">
                        <strong className="not-italic text-slate-700 dark:text-slate-300 print-ink">Figure {fig.number}.</strong> {fig.caption}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </section>
            )}

            {/* Appendices */}
            {did.appendix_pages && did.appendix_pages.length > 0 && (
              <section className="mb-12">
                <SectionLabel>Appendices</SectionLabel>
                <div className="mt-6 flex flex-col gap-10">
                  {did.appendix_pages.map((appendix, i) => (
                    <figure key={i} className="m-0">
                      {appendix.image_data && (
                        <img
                          src={appendix.image_data}
                          alt={appendix.label}
                          className="block max-w-full h-auto rounded-[4px] border border-slate-200 dark:border-slate-700 bg-white"
                        />
                      )}
                      <figcaption className="mt-2.5 text-center text-[13px] text-slate-500 dark:text-slate-400">
                        {appendix.label}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </section>
            )}

            {/* Document Footer */}
            <div className="print-doc-footer pt-8 border-t border-slate-200/80 dark:border-slate-800 flex flex-wrap justify-between items-baseline gap-2 text-[11.5px] text-slate-400">
              <span className="font-mono text-[11px]">Schema v{did._schema_version}</span>
              <span>
                Community-maintained · Verify against{' '}
                <a href="https://assist.dla.mil" target="_blank" rel="noopener noreferrer" className="text-emerald-700 dark:text-emerald-400 hover:underline print-link">
                  ASSIST
                </a>
              </span>
            </div>
          </article>
                </td>
              </tr>
            </tbody>
            <tfoot className="print-page-spacer-bottom">
              <tr>
                <td><div className="print-spacer-bottom" /></td>
              </tr>
            </tfoot>
          </table>

          {/* Discrete repeating PDF footer */}
          <div className="print-only-footer" aria-hidden="true">
            {printFooter}
          </div>

          {/* Site Footer */}
          <footer className="no-print mt-12 border-t border-slate-200/70 pt-6 text-xs text-slate-500 dark:border-slate-800/70 dark:text-slate-400 flex flex-wrap items-center justify-between gap-3">
            <span>DIDfinder.com — Sister site to <a href="https://workstatement.com" target="_blank" rel="noopener noreferrer" className="text-emerald-600 dark:text-emerald-400 hover:underline">WorkStatement.com</a></span>
            <div className="flex items-center gap-4">
              <a href="/llms.txt" className="font-mono hover:text-emerald-600 dark:hover:text-emerald-400">llms.txt</a>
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
