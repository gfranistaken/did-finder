// Generates AI-friendly static assets into public/ from src/data/:
// - public/did/<slug>.md  (clean Markdown version of every DID with YAML frontmatter)
// - public/llms.txt       (llmstxt.org-compliant directory of the site & all DIDs)
import fs from 'node:fs';
import path from 'node:path';

const SITE_URL = 'https://didfinder.com';
const DATA_DIR = path.join(process.cwd(), 'src', 'data');
const PUBLIC_DIR = path.join(process.cwd(), 'public');
const MD_DIR = path.join(PUBLIC_DIR, 'did');

const CATEGORY_LABELS = {
  MGMT: 'Management',
  SESS: 'Systems Engineering',
  NDTI: 'Test & Inspection',
  IPSC: 'Software & IP',
  SAFT: 'System Safety',
  QCIC: 'Quality Control',
  PSSS: 'Provisioning & Support',
  ILSS: 'Integrated Logistics',
  ADMN: 'Administrative',
  FNCL: 'Financial & Cost',
  TMSS: 'Technical Manuals',
  FACR: 'Facilities & MILCON',
  PACK: 'Packaging & PHS&T',
  ENVR: 'Environmental',
  EMCS: 'EMI / EMC',
  HFAC: 'Human Factors',
  MISC: 'Miscellaneous',
};

function yamlQuote(val) {
  return JSON.stringify(String(val ?? ''));
}

function renderRequirements(reqs, depth = 0) {
  if (!Array.isArray(reqs) || reqs.length === 0) return '';
  return reqs
    .map((req) => {
      const indent = '  '.repeat(depth);
      const num = req.number ? `${req.number}` : '';
      const title = req.title ? ` ${req.title}` : '';
      const content = req.content ? ` ${req.content}` : '';
      const tailorable = req.asterisk ? ' *(tailorable)*' : '';
      let line = `${indent}- **${num}${title}**${content}${tailorable}`.replace(/\s+/g, ' ');
      line = `${indent}${line.trimStart()}`;
      if (Array.isArray(req.children) && req.children.length > 0) {
        line += '\n' + renderRequirements(req.children, depth + 1);
      }
      return line;
    })
    .join('\n');
}

function didToMarkdown(did) {
  const lines = [];
  const pageUrl = `${SITE_URL}/did/${did.slug}`;
  const mdUrl = `${SITE_URL}/did/${did.slug}.md`;

  lines.push('---');
  lines.push(`document_number: ${yamlQuote(did.document_number)}`);
  lines.push(`title: ${yamlQuote(did.title)}`);
  lines.push(`slug: ${yamlQuote(did.slug)}`);
  lines.push(`url: ${yamlQuote(pageUrl)}`);
  lines.push(`markdown_url: ${yamlQuote(mdUrl)}`);
  if (did.approval_date) lines.push(`approval_date: ${yamlQuote(did.approval_date)}`);
  if (did.amsc_number) lines.push(`amsc_number: ${yamlQuote(did.amsc_number)}`);
  if (did.preparing_activity) lines.push(`preparing_activity: ${yamlQuote(did.preparing_activity)}`);
  if (did.office_of_primary_responsibility) {
    lines.push(`opr: ${yamlQuote(did.office_of_primary_responsibility)}`);
  }
  if (did.distribution_statement) {
    lines.push(`distribution_statement: ${yamlQuote(did.distribution_statement)}`);
  }
  if (Array.isArray(did.supersedes) && did.supersedes.length > 0) {
    lines.push(`supersedes: [${did.supersedes.map(yamlQuote).join(', ')}]`);
  }
  if (Array.isArray(did.related_dids) && did.related_dids.length > 0) {
    lines.push(`related_dids: [${did.related_dids.map(yamlQuote).join(', ')}]`);
  }
  lines.push('---');
  lines.push('');

  lines.push(`# ${did.document_number} — ${did.title}`);
  lines.push('');
  if (did.summary) {
    lines.push(did.summary.trim());
    lines.push('');
  }

  // Metadata table
  const metaRows = [
    ['Document Number', did.document_number],
    ['Approval Date', did.approval_date],
    ['AMSC Number', did.amsc_number],
    ['Preparing Activity', did.preparing_activity],
    ['Project Number', did.project_number],
    ['OPR', did.office_of_primary_responsibility],
    ['DTIC Applicable', did.dtic_applicable],
    ['GIDEP Applicable', did.gidep_applicable],
    ['Limitation', did.limitation],
    ['Applicable Forms', did.applicable_forms],
    ['Approval Limitation', did.approval_limitation],
    ['Form Version', did.form_version],
    ['DID Format', did.did_format],
    [
      '963C Compliant',
      did['963c_compliant'] === true
        ? 'Yes'
        : did['963c_compliant'] === false
          ? 'No'
          : '',
    ],
  ].filter(([, v]) => v && v !== 'N/A');

  if (metaRows.length > 0) {
    lines.push('## Metadata');
    lines.push('');
    lines.push('| Field | Value |');
    lines.push('| --- | --- |');
    for (const [k, v] of metaRows) {
      lines.push(`| ${k} | ${String(v).replace(/\|/g, '\\|')} |`);
    }
    lines.push('');
  }

  if (did.distribution_statement) {
    lines.push(`> ${did.distribution_statement}`);
    lines.push('');
  }

  if (Array.isArray(did.supersedes) && did.supersedes.length > 0) {
    lines.push(`**Supersedes:** ${did.supersedes.join(', ')}`);
    lines.push('');
  }

  if (Array.isArray(did.related_dids) && did.related_dids.length > 0) {
    lines.push(`**Related DIDs:** ${did.related_dids.join(', ')}`);
    lines.push('');
  }

  if (did.description_purpose) {
    lines.push('## Description & Purpose');
    lines.push('');
    lines.push(did.description_purpose.trim());
    lines.push('');
  }

  if (did.application_interrelationship) {
    lines.push('## Application & Interrelationship');
    lines.push('');
    lines.push(did.application_interrelationship.trim());
    lines.push('');
  }

  if (did.use_relationship) {
    lines.push('## Use & Relationship');
    lines.push('');
    lines.push(did.use_relationship.trim());
    lines.push('');
  }

  if (Array.isArray(did.preparation_instructions) && did.preparation_instructions.length > 0) {
    lines.push('## Preparation Instructions');
    lines.push('');
    lines.push(renderRequirements(did.preparation_instructions));
    lines.push('');
  }

  if (Array.isArray(did.references) && did.references.length > 0) {
    lines.push('## References');
    lines.push('');
    for (const ref of did.references) {
      lines.push(`- ${ref.label ? `${ref.label}: ` : ''}${ref.url}`);
    }
    lines.push('');
  }

  if (Array.isArray(did.figures) && did.figures.length > 0) {
    lines.push('## Figures');
    lines.push('');
    for (const fig of did.figures) {
      const imgUrl = fig.image_data ? `${SITE_URL}${fig.image_data}` : '';
      lines.push(`- **Figure ${fig.number}:** ${fig.caption || ''}${imgUrl ? ` (${imgUrl})` : ''}`);
    }
    lines.push('');
  }

  lines.push('---');
  lines.push(`Source: ${pageUrl} | Community-maintained open-source DID registry. Verify against official ASSIST (https://assist.dla.mil).`);
  lines.push('');

  return lines.join('\n');
}

if (!fs.existsSync(DATA_DIR)) {
  console.error(`DID data directory not found at ${DATA_DIR}. Run scripts/fetch-data.mjs first.`);
  process.exit(1);
}

const files = fs
  .readdirSync(DATA_DIR, { recursive: true })
  .filter((f) => String(f).endsWith('.json'));

const dids = files.map((f) => {
  const raw = fs.readFileSync(path.join(DATA_DIR, f), 'utf-8');
  return JSON.parse(raw.replace(/^\uFEFF/, ''));
});

dids.sort((a, b) => a.document_number.localeCompare(b.document_number));

// 1. Write per-DID Markdown files into public/did/<slug>.md
fs.rmSync(MD_DIR, { recursive: true, force: true });
fs.mkdirSync(MD_DIR, { recursive: true });

for (const did of dids) {
  const md = didToMarkdown(did);
  fs.writeFileSync(path.join(MD_DIR, `${did.slug}.md`), md, 'utf-8');
}

// 2. Group DIDs by functional area for llms.txt
const byCategory = new Map();
for (const did of dids) {
  const cat = (did.document_number.split('-')[1] || 'MISC').toUpperCase();
  if (!byCategory.has(cat)) byCategory.set(cat, []);
  byCategory.get(cat).push(did);
}

const sortedCategories = Array.from(byCategory.entries()).sort((a, b) => b[1].length - a[1].length);

const llmsLines = [];
llmsLines.push('# DIDfinder.com');
llmsLines.push('');
llmsLines.push(
  `> Open-source, machine-readable directory of ${dids.length.toLocaleString()} U.S. Department of Defense (DoD) Data Item Descriptions (DIDs) used for Contract Data Requirements Lists (CDRLs / DD Form 1423). Sister site to WorkStatement.com.`
);
llmsLines.push('');
llmsLines.push(
  'Every DID is available as an HTML page (`/did/{slug}`), a clean Markdown document with YAML frontmatter (`/did/{slug}.md`), and structured JSON on GitHub (`https://github.com/gfranistaken/did-data`). Always verify official contract requirements against DLA ASSIST (https://assist.dla.mil).'
);
llmsLines.push('');
llmsLines.push('## Key Resources');
llmsLines.push('');
llmsLines.push(`- [Browse & Search All DIDs](${SITE_URL}/): Full-text search across document numbers, titles, and preparation instructions.`);
llmsLines.push(`- [About DIDfinder](${SITE_URL}/about): Overview of Data Item Descriptions, data schema, and how to contribute.`);
llmsLines.push(`- [Unofficial Disclaimer](${SITE_URL}/disclaimer): Governance notice and public-domain licensing.`);
llmsLines.push(`- [Full-Text Search Index (JSON)](${SITE_URL}/search-index.json): Client-side search index across all ${dids.length} DIDs.`);
llmsLines.push(`- [XML Sitemap](${SITE_URL}/sitemap.xml): Complete list of canonical HTML URLs.`);
llmsLines.push(`- [Structured JSON Source Repo](https://github.com/gfranistaken/did-data): Open-source Git repository of DID JSON files.`);
llmsLines.push(`- [WorkStatement.com (Sister Site)](https://workstatement.com/dids): DD Form 1423 Block 16 CDRL tailoring and MIL-STD-881F templates.`);
llmsLines.push('');

for (const [cat, items] of sortedCategories) {
  const label = CATEGORY_LABELS[cat] ? `${cat} — ${CATEGORY_LABELS[cat]}` : cat;
  llmsLines.push(`## ${label} (${items.length})`);
  llmsLines.push('');
  for (const did of items) {
    const rawSummary = (did.summary || did.use_relationship || did.description_purpose || '')
      .replace(/\s+/g, ' ')
      .trim();
    const shortSummary =
      rawSummary.length > 160 ? `${rawSummary.slice(0, 157).trimEnd()}...` : rawSummary;
    llmsLines.push(
      `- [${did.document_number}: ${did.title}](${SITE_URL}/did/${did.slug}.md)${shortSummary ? `: ${shortSummary}` : ''}`
    );
  }
  llmsLines.push('');
}

const llmsContent = llmsLines.join('\n');
fs.writeFileSync(path.join(PUBLIC_DIR, 'llms.txt'), llmsContent, 'utf-8');

console.log(`Generated ${dids.length} Markdown files in public/did/`);
console.log(`Generated public/llms.txt (${(Buffer.byteLength(llmsContent, 'utf-8') / 1024).toFixed(1)} KB)`);
