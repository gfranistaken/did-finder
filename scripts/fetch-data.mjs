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

console.log(`Fetched ${files.length} DID documents into src/data`);
