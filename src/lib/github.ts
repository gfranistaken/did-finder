import fs from 'fs';
import path from 'path';
import type { DIDDocument } from './types';

// Populated by scripts/fetch-data.mjs (runs automatically via the prebuild hook).
const DATA_DIR = path.join(process.cwd(), 'src', 'data');

let cache: DIDDocument[] | null = null;

export async function fetchAllDIDs(): Promise<DIDDocument[]> {
  if (cache) return cache;

  if (!fs.existsSync(DATA_DIR)) {
    throw new Error(
      `DID data directory not found at ${DATA_DIR}. ` +
      `Run "node scripts/fetch-data.mjs" to download it from the did-data repo.`
    );
  }

  const files = fs.readdirSync(DATA_DIR).filter(f => f.endsWith('.json'));
  const dids = files.map(f => {
    const raw = fs.readFileSync(path.join(DATA_DIR, f), 'utf-8');
    // Some data files begin with a UTF-8 BOM, which JSON.parse rejects.
    const did = JSON.parse(raw.replace(/^﻿/, '')) as DIDDocument;
    did._filename = f;
    return did;
  });

  const slugs = dids.map(d => d.slug);
  const dupes = slugs.filter((s, i) => slugs.indexOf(s) !== i);
  if (dupes.length > 0) {
    throw new Error(`Duplicate slugs detected: ${dupes.join(', ')}`);
  }

  cache = dids;
  return dids;
}

export async function fetchDIDBySlug(slug: string): Promise<DIDDocument | null> {
  const all = await fetchAllDIDs();
  return all.find(d => d.slug === slug) ?? null;
}
