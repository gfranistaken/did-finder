import type { Metadata } from 'next';
import Link from 'next/link';
import SiteHeader from '@/components/SiteHeader';
import SiteSidebar from '@/components/SiteSidebar';

export const metadata: Metadata = {
  title: 'About — DIDfinder.com',
  description:
    'Learn what U.S. DoD Data Item Descriptions (DIDs) are, how DIDfinder converts them into searchable HTML, Markdown, and JSON, and how to contribute.',
  alternates: {
    canonical: 'https://didfinder.com/about',
  },
  openGraph: {
    title: 'About — DIDfinder.com',
    description:
      'Open-source, machine-readable reference for U.S. defense Data Item Descriptions (DIDs).',
    url: 'https://didfinder.com/about',
    type: 'website',
    images: [
      {
        url: '/og.png',
        width: 1200,
        height: 630,
        alt: 'DIDfinder.com — Open Source Data Item Descriptions',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About — DIDfinder.com',
    description:
      'Open-source, machine-readable reference for U.S. defense Data Item Descriptions (DIDs).',
    images: ['/og.png'],
  },
};

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900 dark:bg-[#0b0f14] dark:text-slate-100">
      <SiteHeader />

      <div className="mx-auto flex w-full max-w-[1440px] flex-1 gap-8 px-4 sm:px-6 lg:px-8">
        <SiteSidebar />

        <main className="min-w-0 flex-1 py-8 lg:py-10 max-w-3xl">
          <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            About · Open-Source Defense Reference
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            About DIDfinder.com
          </h1>
          <p className="mt-2.5 text-base text-slate-600 dark:text-slate-400">
            An open-source, machine-readable reference for U.S. defense Data Item Descriptions — sister site to{' '}
            <a href="https://workstatement.com" target="_blank" rel="noopener noreferrer" className="font-semibold text-emerald-600 dark:text-emerald-400 hover:underline">
              WorkStatement.com
            </a>.
          </p>

          <div className="mt-8 space-y-8 text-sm leading-relaxed text-slate-700 dark:text-slate-300 border-t border-slate-200/80 dark:border-slate-800 pt-8">
            <section className="space-y-3">
              <h2 className="text-lg font-semibold text-slate-900 dark:text-white">What are DIDs?</h2>
              <p>
                Data Item Descriptions (DIDs) are documents used in U.S. defense acquisition that define the format, content, preparation instructions, and delivery requirements for contract data deliverables. When a government contract requires a contractor to deliver a report, plan, specification, or technical manual, a DID defines what that document must contain.
              </p>
              <p>
                DIDs are managed by the Defense Standardization Program and listed in the{' '}
                <a href="https://assist.dla.mil" target="_blank" rel="noopener noreferrer" className="font-medium text-emerald-600 dark:text-emerald-400 hover:underline">
                  ASSIST database
                </a>. They are public documents, but historically only exist as static PDFs—hard to search, impossible to diff, and lacking an open contribution loop.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg font-semibold text-slate-900 dark:text-white">What DIDfinder does</h2>
              <p>
                DIDfinder turns those static PDFs into a fast, searchable, version-controlled web resource. Every DID in this database is converted into structured JSON and published openly on GitHub:
              </p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>Full-text search across document numbers, titles, and preparation instructions</li>
                <li>Clean, readable hierarchy of every requirement—including nested sub-requirements</li>
                <li>Print-optimized and PDF export for offline acquisition packages</li>
                <li>Open Git version history and community pull requests</li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg font-semibold text-slate-900 dark:text-white">How to contribute</h2>
              <p>
                Structured DID JSON data lives at{' '}
                <a href="https://github.com/gfranistaken/did-data" target="_blank" rel="noopener noreferrer" className="font-mono text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline">
                  gfranistaken/did-data
                </a>, and the viewer application lives at{' '}
                <a href="https://github.com/gfranistaken/did-finder" target="_blank" rel="noopener noreferrer" className="font-mono text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline">
                  gfranistaken/did-finder
                </a>.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Disclaimer</h2>
              <p>
                DIDfinder is an independent community resource and is not affiliated with, endorsed by, or an official publication of the U.S. Department of War, Department of Defense, or any government agency. Always verify against{' '}
                <a href="https://assist.dla.mil" target="_blank" rel="noopener noreferrer" className="font-medium text-emerald-600 dark:text-emerald-400 hover:underline">
                  ASSIST
                </a>. Read the full{' '}
                <Link href="/disclaimer" className="font-medium text-emerald-600 dark:text-emerald-400 hover:underline">
                  Disclaimer
                </Link>.
              </p>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}
