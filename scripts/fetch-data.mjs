// Fetches DID data from the gfranistaken/did-data repo into src/data before `next build`.
// A single shallow git clone replaces the per-page fetches to api.github.com /
// raw.githubusercontent.com, which time out and hit rate limits on Cloudflare's builders.
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';

const REPO_URL = 'https://github.com/gfranistaken/did-data.git';
const BRANCH = 'master';
const SUBDIR = 'dids';
const DEST = path.join(process.cwd(), 'src', 'data');
const MAX_ATTEMPTS = 3;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

let cloneDir = null;
for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'did-data-'));
  try {
    execSync(
      `git clone --depth 1 --branch ${BRANCH} ${REPO_URL} ${JSON.stringify(tmp)}`,
      { stdio: 'inherit' }
    );
    cloneDir = tmp;
    break;
  } catch (err) {
    fs.rmSync(tmp, { recursive: true, force: true });
    if (attempt === MAX_ATTEMPTS) {
      console.error(`Failed to clone ${REPO_URL} after ${MAX_ATTEMPTS} attempts.`);
      throw err;
    }
    const delay = attempt * 5000;
    console.warn(`Clone attempt ${attempt} failed; retrying in ${delay / 1000}s...`);
    await sleep(delay);
  }
}

const srcDir = path.join(cloneDir, SUBDIR);
// Recursive: works whether dids/ is flat or sharded into subdirectories.
const files = fs
  .readdirSync(srcDir, { recursive: true })
  .filter((f) => f.endsWith('.json'));
if (files.length === 0) {
  throw new Error(`No JSON files found in ${REPO_URL}/${SUBDIR} on branch ${BRANCH}`);
}

fs.rmSync(DEST, { recursive: true, force: true });
fs.mkdirSync(DEST, { recursive: true });
for (const f of files) {
  fs.mkdirSync(path.dirname(path.join(DEST, f)), { recursive: true });
  fs.copyFileSync(path.join(srcDir, f), path.join(DEST, f));
}
fs.rmSync(cloneDir, { recursive: true, force: true });

// Extract base64-embedded figure images into public/figures/ and point the
// JSON at the static file instead. Left inline, the data URIs get baked into
// every prerendered page, producing HTML files past Cloudflare's 25 MiB limit.
const FIGURES_DIR = path.join(process.cwd(), 'public', 'figures');
fs.rmSync(FIGURES_DIR, { recursive: true, force: true });
fs.mkdirSync(FIGURES_DIR, { recursive: true });
let extracted = 0;
for (const f of files) {
  const jsonPath = path.join(DEST, f);
  const raw = fs.readFileSync(jsonPath, 'utf-8');
  const did = JSON.parse(raw.replace(/^﻿/, ''));
  if (!Array.isArray(did.figures)) continue;
  let changed = false;
  did.figures.forEach((fig, i) => {
    const m = /^data:image\/(\w+);base64,(.*)$/s.exec(fig?.image_data ?? '');
    if (!m) return;
    const name = `${did.slug}-fig-${String(fig.number ?? i + 1).replace(/[^\w.-]/g, '_')}.${m[1]}`;
    fs.writeFileSync(path.join(FIGURES_DIR, name), Buffer.from(m[2], 'base64'));
    fig.image_data = `/figures/${name}`;
    changed = true;
    extracted++;
  });
  if (changed) fs.writeFileSync(jsonPath, JSON.stringify(did, null, 2));
}

console.log(`Fetched ${files.length} DID documents into src/data`);
console.log(`Extracted ${extracted} embedded figure images into public/figures`);
