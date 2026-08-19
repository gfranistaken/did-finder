import type { DIDDocument, DIDRequirement } from './types';

function flattenReqs(reqs: DIDRequirement[]): string {
  return reqs.map(r => `${r.title} ${r.content} ${flattenReqs(r.children ?? [])}`).join(' ');
}

// Full-text blob for one DID. Served via /search-index.json rather than
// embedded in the page HTML, which would blow past social scrapers' size caps.
export function buildSearchText(did: DIDDocument): string {
  return [
    did.document_number,
    did.title,
    did.summary,
    did.use_relationship,
    flattenReqs(did.preparation_instructions),
  ].join(' ');
}
