import { fetchAllDIDs } from '@/lib/github';
import SearchPage from '@/components/SearchPage';
import type { DIDSummary } from '@/lib/types';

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

  return <SearchPage dids={didSummaries} />;
}
