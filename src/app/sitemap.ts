import type { MetadataRoute } from 'next';
import { fetchAllDIDs } from '@/lib/github';

export const dynamic = 'force-static';

const SITE_URL = 'https://didfinder.com';

function parseDate(dateStr?: string): Date | undefined {
  if (!dateStr) return undefined;
  const parsed = new Date(`${dateStr}T00:00:00Z`);
  return Number.isNaN(parsed.getTime()) ? undefined : parsed;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const dids = await fetchAllDIDs();
  const buildDate = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/`,
      lastModified: buildDate,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/about`,
      lastModified: buildDate,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${SITE_URL}/disclaimer`,
      lastModified: buildDate,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/llms.txt`,
      lastModified: buildDate,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
  ];

  const didRoutes: MetadataRoute.Sitemap = dids
    .slice()
    .sort((a, b) => a.document_number.localeCompare(b.document_number))
    .map((did) => ({
      url: `${SITE_URL}/did/${did.slug}`,
      lastModified: parseDate(did.approval_date) ?? buildDate,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    }));

  return [...staticRoutes, ...didRoutes];
}
