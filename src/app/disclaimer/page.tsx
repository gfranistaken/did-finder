import type { Metadata } from 'next';
import SiteHeader from '@/components/SiteHeader';
import SiteSidebar from '@/components/SiteSidebar';

export const metadata: Metadata = {
  title: 'Disclaimer — DIDfinder.com',
  description:
    'Unofficial resource disclaimer for DIDfinder.com. Always verify DoD Data Item Descriptions against DLA ASSIST.',
  alternates: {
    canonical: 'https://didfinder.com/disclaimer',
  },
  openGraph: {
    title: 'Disclaimer — DIDfinder.com',
    description: 'Unofficial resource disclaimer for DIDfinder.com.',
    url: 'https://didfinder.com/disclaimer',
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
    title: 'Disclaimer — DIDfinder.com',
    description: 'Unofficial resource disclaimer for DIDfinder.com.',
    images: ['/og.png'],
  },
};

export default function DisclaimerPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900 dark:bg-[#0b0f14] dark:text-slate-100">
      <SiteHeader />

      <div className="mx-auto flex w-full max-w-[1440px] flex-1 gap-8 px-4 sm:px-6 lg:px-8">
        <SiteSidebar />

        <main className="min-w-0 flex-1 py-8 lg:py-10 max-w-3xl">
          <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            Legal &amp; Governance Notice
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            Unofficial Resource Disclaimer
          </h1>
          <p className="mt-2 text-sm text-slate-500">Last updated December 2026</p>

          <div className="mt-8 space-y-7 text-sm leading-relaxed text-slate-700 dark:text-slate-300 border-t border-slate-200/80 dark:border-slate-800 pt-8">
            <blockquote className="rounded-r-lg border-l-2 border-emerald-500 bg-emerald-50/60 dark:bg-emerald-950/25 px-4 py-3 text-slate-800 dark:text-slate-200">
              <strong>Not an Official U.S. Government Website:</strong> DIDfinder.com is an independent, community-maintained project. It is <strong>not</strong> affiliated with, endorsed by, sponsored by, or an official product of the U.S. Department of War, U.S. Department of Defense (DoD), Defense Standardization Program Office, Defense Logistics Agency, or any government agency.
            </blockquote>

            <section className="space-y-2.5">
              <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Accuracy and completeness</h2>
              <p>
                DID content on this site has been converted from publicly available source documents and may contain transcription errors, omissions, or outdated revisions. We make no warranties of any kind regarding accuracy, completeness, or suitability.
              </p>
              <p>
                <strong className="text-slate-900 dark:text-white">Always verify content against the authoritative source</strong> — the{' '}
                <a href="https://assist.dla.mil" target="_blank" rel="noopener noreferrer" className="font-medium text-emerald-600 dark:text-emerald-400 hover:underline">
                  ASSIST database
                </a>{' '}
                maintained by the Defense Logistics Agency — before using any DID for contractual, legal, or acquisition purposes.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="text-lg font-semibold text-slate-900 dark:text-white">No legal or acquisition advice</h2>
              <p>
                Nothing on this site constitutes legal advice, acquisition guidance, or contracting officer direction. Always coordinate solicitation and CDRL language with a warranted Contracting Officer and legal counsel.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Public domain content &amp; license</h2>
              <p>
                Data Item Descriptions are U.S. government works in the public domain. The structured JSON representation and site code are open source under the MIT license at{' '}
                <a href="https://github.com/gfranistaken/did-finder" target="_blank" rel="noopener noreferrer" className="font-mono text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline">
                  github.com/gfranistaken/did-finder
                </a>.
              </p>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}
