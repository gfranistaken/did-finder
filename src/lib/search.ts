import type { DIDSummary, SearchIndex } from './types';

export function searchDIDs(query: string, dids: DIDSummary[], index: SearchIndex | null): DIDSummary[] {
  if (!query || query.length < 2) return [];
  const q = query.toLowerCase();
  return dids.filter(did => {
    if (`${did.document_number} ${did.title} ${did.summary}`.toLowerCase().includes(q)) return true;
    // Full text (use relationship + preparation instructions) once the index has loaded.
    const text = index?.[did.slug];
    return text !== undefined && text.toLowerCase().includes(q);
  });
}
