import type { Metadata } from 'next';
import { fetchAllDIDs, fetchDIDBySlug } from '@/lib/github';
import DIDDocument from '@/components/DIDDocument';
import { notFound } from 'next/navigation';

const SITE_URL = 'https://didfinder.com';

export async function generateStaticParams() {
  const dids = await fetchAllDIDs();
  return dids.map((d) => ({ slug: d.slug }));
}

function buildDescription(did: NonNullable<Awaited<ReturnType<typeof fetchDIDBySlug>>>): string {
  const raw = (did.summary || did.use_relationship || did.description_purpose || '')
    .replace(/\s+/g, ' ')
    .trim();
  const base = raw || `Data Item Description ${did.document_number}: ${did.title}.`;
  return base.length > 160 ? `${base.slice(0, 157).trimEnd()}...` : base;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const did = await fetchDIDBySlug(slug);
  if (!did) return {};

  const pageUrl = `${SITE_URL}/did/${did.slug}`;
  const mdUrl = `${SITE_URL}/did/${did.slug}.md`;
  const title = `${did.document_number}: ${did.title} — DoD Data Item Description | DIDfinder.com`;
  const description = buildDescription(did);
  const category = did.document_number.split('-')[1];

  const keywords = [
    did.document_number,
    did.title,
    'Data Item Description',
    'DoD DID',
    'CDRL',
    'DD Form 1423',
    category,
    did.preparing_activity,
    ...(did.supersedes ?? []),
  ].filter(Boolean) as string[];

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: pageUrl,
      types: {
        'text/markdown': mdUrl,
      },
    },
    openGraph: {
      title: `${did.document_number} — ${did.title}`,
      description,
      url: pageUrl,
      siteName: 'DIDfinder.com',
      type: 'article',
      ...(did.approval_date ? { publishedTime: `${did.approval_date}T00:00:00Z` } : {}),
      images: [
        {
          url: '/og.png',
          width: 1200,
          height: 630,
          alt: `${did.document_number} — ${did.title}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${did.document_number} — ${did.title}`,
      description,
      images: ['/og.png'],
    },
  };
}

export default async function DIDPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [did, allDIDs] = await Promise.all([fetchDIDBySlug(slug), fetchAllDIDs()]);
  if (!did) notFound();

  // Map superseded and related document numbers to known slugs for internal linking
  const docNumToSlug = new Map<string, string>();
  for (const item of allDIDs) {
    docNumToSlug.set(item.document_number.toUpperCase(), item.slug);
  }
  const linkedSlugs: Record<string, string> = {};
  for (const ref of [...(did.supersedes ?? []), ...(did.related_dids ?? [])]) {
    const match = docNumToSlug.get(ref.trim().toUpperCase());
    if (match) linkedSlugs[ref] = match;
  }

  const pageUrl = `${SITE_URL}/did/${did.slug}`;
  const mdUrl = `${SITE_URL}/did/${did.slug}.md`;
  const githubJsonUrl = `https://github.com/gfranistaken/did-data/blob/master/dids/${(
    did._filename ?? `${did.document_number} ${did.title}.json`
  )
    .split('/')
    .map(encodeURIComponent)
    .join('/')}`;
  const category = (did.document_number.split('-')[1] || 'DID').toUpperCase();
  const description = buildDescription(did);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TechArticle',
        '@id': `${pageUrl}#article`,
        identifier: did.document_number,
        name: `${did.document_number}: ${did.title}`,
        headline: `${did.document_number} — ${did.title}`,
        description,
        url: pageUrl,
        mainEntityOfPage: pageUrl,
        isAccessibleForFree: true,
        inLanguage: 'en-US',
        ...(did.approval_date ? { datePublished: did.approval_date } : {}),
        ...(did.preparing_activity
          ? {
              author: {
                '@type': 'Organization',
                name: did.preparing_activity,
              },
            }
          : {}),
        publisher: {
          '@type': 'Organization',
          name: 'DIDfinder.com',
          url: SITE_URL,
        },
        about: {
          '@type': 'Thing',
          name: 'U.S. Department of Defense Data Item Description (DID)',
        },
        keywords: [
          did.document_number,
          did.title,
          category,
          'Data Item Description',
          'CDRL',
          'DD Form 1423',
        ].join(', '),
        encoding: [
          {
            '@type': 'MediaObject',
            encodingFormat: 'text/markdown',
            contentUrl: mdUrl,
          },
          {
            '@type': 'MediaObject',
            encodingFormat: 'application/json',
            contentUrl: githubJsonUrl,
          },
        ],
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'DIDfinder.com',
            item: `${SITE_URL}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: category,
            item: `${SITE_URL}/?cat=${encodeURIComponent(category)}`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: did.document_number,
            item: pageUrl,
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <DIDDocument did={did} linkedSlugs={linkedSlugs} />
    </>
  );
}
