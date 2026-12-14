import type { Metadata, Viewport } from 'next';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { ScrollProgress } from '@/components/layout/ScrollProgress';
import { CookieConsent } from '@/components/layout/CookieConsent';
import { site } from '@/lib/data/site';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.cameronpng.com'),
  title: {
    default: 'Cameron Construction Services | Civil Construction in Lae, PNG',
    template: '%s | Cameron Construction Services',
  },
  description: site.description,
  keywords: [
    'civil construction',
    'Papua New Guinea',
    'Lae',
    'aggregate services',
    'machinery hire',
    'concrete solutions',
    'road construction',
    'Cameron Construction',
  ],
  openGraph: {
    title: 'Cameron Construction Services',
    description: site.description,
    type: 'website',
    locale: 'en_AU',
    siteName: 'Cameron Construction Services',
  },
  robots: { index: true, follow: true },
  icons: {
    icon: '/favicon.png',
    apple: '/favicon.png',
  },
};

export const viewport: Viewport = {
  themeColor: '#1B2D4F',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-white">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-lg focus:bg-navy focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <ScrollProgress />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <CookieConsent />
      </body>
    </html>
  );
}
