import './globals.css';
import type { Metadata } from 'next';
import { Inter, Orbitron } from 'next/font/google';
import { QueryProvider } from '@/components/query-provider';
import { LoadingScreen } from '@/components/loading-screen';
import { NewsTicker } from '@/components/news-ticker';
import { Navbar } from '@/components/navbar';
import { GlobalSearch } from '@/components/global-search';
import { SoundtrackToggle } from '@/components/soundtrack-toggle';
import { Toaster } from '@/components/ui/sonner';
import { SoundProvider } from '@/contexts/sound-context';
import { cn } from '@/lib/utils';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const orbitron = Orbitron({ subsets: ['latin'], variable: '--font-orbitron', display: 'swap', weight: ['400', '500', '600', '700', '800', '900'] });

const SITE_URL = 'https://avengers-doomsday.vercel.app';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Avengers: Doomsday Countdown',
    template: '%s | Avengers: Doomsday Countdown',
  },
  description:
    'The official-style countdown to Avengers: Doomsday — in theaters December 18, 2026. Trailers, cast, news, watch order, the Doctor Doom dossier, and an interactive multiverse map.',
  keywords: [
    'Avengers Doomsday', 'Marvel', 'MCU', 'Doctor Doom', 'Robert Downey Jr',
    'Avengers 5', 'Marvel countdown', 'Avengers 2026', 'Fantastic Four',
  ],
  authors: [{ name: 'Avengers: Doomsday Countdown' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    siteName: 'Avengers: Doomsday Countdown',
    title: 'Avengers: Doomsday Countdown',
    description: 'The countdown to Avengers: Doomsday has begun. December 18, 2026.',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Avengers: Doomsday' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Avengers: Doomsday Countdown',
    description: 'The countdown to Avengers: Doomsday has begun. December 18, 2026.',
    images: ['/og.png'],
  },
  robots: { index: true, follow: true },
  manifest: '/manifest.webmanifest',
};

export const metadataViewport = {
  themeColor: '#0a0a0f',
  width: 'device-width',
  initialScale: 1,
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Movie',
  name: 'Avengers: Doomsday',
  url: SITE_URL,
  datePublished: '2026-12-18',
  director: { '@type': 'Person', name: 'Joe Russo, Anthony Russo' },
  productionCompany: { '@type': 'Organization', name: 'Marvel Studios' },
  genre: ['Action', 'Adventure', 'Science Fiction', 'Superhero'],
  description:
    'Avengers: Doomsday is an upcoming American superhero film based on the Avengers team from Marvel Comics.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={cn(inter.variable, orbitron.variable, 'font-body antialiased bg-background text-foreground')}>
        <SoundProvider>
          <QueryProvider>
            <LoadingScreen />
            <div className="relative min-h-screen cinematic-gradient">
              <NewsTicker />
              <Navbar />
              <GlobalSearch />
              <SoundtrackToggle />
              {children}
            </div>
            <Toaster />
          </QueryProvider>
        </SoundProvider>
      </body>
    </html>
  );
}
