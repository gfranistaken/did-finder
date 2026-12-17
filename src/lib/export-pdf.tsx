import type { DIDDocument } from './types';

function formatPrintTimestamp(date: Date): string {
  return date.toLocaleString('en-US', {
    month: 'numeric',
    day: 'numeric',
    year: '2-digit',
    hour: 'numeric',
    minute: '2-digit',
  });
}

export function getPrintFooterText(): string {
  if (typeof window === 'undefined') return '';
  const url = `${window.location.host}${window.location.pathname}`;
  return `${url} - ${formatPrintTimestamp(new Date())}`;
}

export function getPrintDocumentTitle(did: DIDDocument): string {
  return `${did.document_number} ${did.title}`
    .replace(/[\\/:*?"<>|]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

// Uses the browser's native print dialog as an MVP.
// Full @react-pdf/renderer integration is a planned enhancement.
export function exportToPDF(did: DIDDocument): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  const previousTitle = document.title;
  document.title = getPrintDocumentTitle(did);

  const restore = () => {
    document.title = previousTitle;
    window.removeEventListener('afterprint', restore);
  };
  window.addEventListener('afterprint', restore);

  window.print();
}
