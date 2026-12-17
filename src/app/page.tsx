import type { Metadata } from 'next';
import { fetchAllDIDs } from '@/lib/github';
import SearchPage from '@/components/SearchPage';
import type { DIDSummary } from '@/lib/types';

export const metadata: Metadata = {
  alternates: {
    canonical: 'https://didfinder.com/',
    types: {
      'text/plain': 'https://didfinder.com/llms.txt',
    },
  },
};

export default async function Home() {
  const dids = await fetchAllDIDs();

  // Full-text search data lives in /search-index.json, fetched client-side —
  // embedding it here pushes the page past social scrapers' size limits.
  const didSummaries: DIDSummary[] = dids.map(d => ({
    document_number: d.document_number,
    slug: d.slug,
    title: d.title,
    summary: d.summary,
    approval_date: d.approval_date,
    preparing_activity: d.preparing_activity,
  }));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': 'https://didfinder.com/#website',
        name: 'DIDfinder.com',
        url: 'https://didfinder.com',
        description:
          'Open-source, machine-readable directory of U.S. Department of Defense Data Item Descriptions (DIDs) for CDRLs and DD Form 1423.',
        potentialAction: {
          '@type': 'SearchAction',
          target: {
            '@type': 'EntryPoint',
            urlTemplate: 'https://didfinder.com/?q={search_term_string}',
          },
          'query-input': 'required name=search_term_string',
        },
      },
      {
        '@type': 'DataCatalog',
        '@id': 'https://didfinder.com/#catalog',
        name: 'DIDfinder.com DoD Data Item Descriptions Registry',
        description: `Searchable catalog of ${dids.length.toLocaleString()} U.S. DoD Data Item Descriptions (DIDs) available in HTML, Markdown, JSON, and PDF.`,
        url: 'https://didfinder.com',
        license: 'https://opensource.org/licenses/MIT',
        isAccessibleForFree: true,
        sameAs: ['https://github.com/gfranistaken/did-data'],
        publisher: {
          '@type': 'Organization',
          name: 'DIDfinder.com',
          url: 'https://didfinder.com',
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SearchPage dids={didSummaries} />
    </>
  );
}
