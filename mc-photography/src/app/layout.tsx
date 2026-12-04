import type { Metadata } from 'next';
import { site } from '@/data/site';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: 'M.C. Photography & Video | NYC Weddings & Quinceañeras',
  description:
    'Queens wedding and quinceañera photography, 4K videography, bilingual DJs, cold sparklers, 360 booths, and stretch limousines across New York City and Long Island.',
  openGraph: {
    title: 'M.C. Photography & Video | NYC Weddings & Quinceañeras',
    description:
      'One Queens production team for photography, 4K cinema, bilingual entertainment, reception SFX, and limousines since 2016.',
    url: site.url,
    siteName: site.brandFull,
    type: 'website',
    images: ['og.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'M.C. Photography & Video | NYC Weddings & Quinceañeras',
    description:
      'One Queens production team for photography, 4K cinema, bilingual entertainment, reception SFX, and limousines since 2016.',
    images: ['og.png'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#fbf4eb" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:ital,wght@0,400;0,500;0,700;1,500&family=Roboto+Condensed:wght@700;800&family=Roboto+Mono:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
