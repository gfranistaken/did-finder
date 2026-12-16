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
  title: 'DIDfinder.com — Open Source Data Item Descriptions',
  description:
    'A community-maintained, machine-readable repository of DoD Data Item Descriptions (DIDs). Search, browse, and export defense DIDs — sister site to WorkStatement.com.',
  icons: {
    icon: '/didfinder-favicon.svg',
  },
  openGraph: {
    title: 'DIDfinder.com — Open Source Data Item Descriptions',
    description: 'Search, browse, and export DoD Data Item Descriptions.',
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
    description: 'Search, browse, and export DoD Data Item Descriptions.',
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
