import { fetchAllDIDs } from '@/lib/github';
import { buildSearchText } from '@/lib/search-text';

// Emitted as a static file by `output: 'export'`.
export const dynamic = 'force-static';

export async function GET() {
  const dids = await fetchAllDIDs();
  const index: Record<string, string> = {};
  for (const did of dids) {
    index[did.slug] = buildSearchText(did);
  }
  return Response.json(index);
}
