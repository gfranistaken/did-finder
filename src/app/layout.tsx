import type { Metadata, Viewport } from 'next';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import './globals.css';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL('https://didfinder.com'),
  title: {
    default: 'DIDfinder.com — Open Source Data Item Descriptions',
    template: '%s',
  },
  description:
    'A community-maintained, machine-readable repository of U.S. DoD Data Item Descriptions (DIDs) for CDRLs and DD Form 1423. Search, browse, and export defense DIDs in HTML, Markdown, JSON, and PDF.',
  keywords: [
    'Data Item Description',
    'DID',
    'DoD DID',
    'CDRL',
    'DD Form 1423',
    'ASSIST database',
    'Defense Standardization Program',
    'SOW',
    'PWS',
    'defense acquisition',
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: 'https://didfinder.com',
  },
  icons: {
    icon: '/didfinder-favicon.svg',
  },
  openGraph: {
    title: 'DIDfinder.com — Open Source Data Item Descriptions',
    description:
      'Search, browse, and export U.S. DoD Data Item Descriptions (DIDs) for CDRLs in HTML, Markdown, JSON, and PDF.',
    url: 'https://didfinder.com',
    siteName: 'DIDfinder.com',
    type: 'website',
    images: [
      {
        url: '/og.png',
        width: 1200,
        height: 630,
        alt: 'DIDfinder — Open Source Data Item Descriptions',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DIDfinder.com — Open Source Data Item Descriptions',
    description:
      'Search, browse, and export U.S. DoD Data Item Descriptions (DIDs) for CDRLs.',
    images: ['/og.png'],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(() => {
              try {
                const t = localStorage.getItem('df-theme');
                const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                if (t === 'dark' || (!t && prefersDark)) {
                  document.documentElement.classList.add('dark');
                }
              } catch {}
            })();`,
          }}
        />
      </head>
      <body className={`${GeistSans.variable} ${GeistMono.variable} min-h-screen bg-white text-slate-900 dark:bg-[#0b0f14] dark:text-slate-100 antialiased`}>
        {children}
      </body>
    </html>
  );
}
