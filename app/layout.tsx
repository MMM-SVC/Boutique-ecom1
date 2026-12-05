import '@fontsource/cormorant-garamond/400.css';
import '@fontsource/cormorant-garamond/500.css';
import '@fontsource/cormorant-garamond/400-italic.css';
import '@fontsource/jost/300.css';
import '@fontsource/jost/400.css';
import '@fontsource/jost/500.css';
import './globals.css';
import type { Metadata, Viewport } from 'next';
import { headers } from 'next/headers';
import type { ReactNode } from 'react';
import { CartProvider } from '@/components/CartProvider';
import { CookieConsent } from '@/components/CookieConsent';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { siteUrl } from '@/lib/env';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: {
    default: 'Maison Valène Paris — Scalp Care System',
    template: '%s · Maison Valène Paris',
  },
  description:
    'Un cuir chevelu plus propre, plus confortable, plus équilibré. En 30 jours. La Méthode E.S.N™ : exfolier, stimuler, nourrir.',
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    siteName: 'Maison Valène Paris',
    images: [{ url: '/images/hero.webp', width: 2000, height: 1116 }],
  },
};

export const viewport: Viewport = {
  themeColor: '#FBF9F7',
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  // Lecture des en-têtes : rend chaque page dynamique pour appliquer le nonce CSP.
  await headers();
  return (
    <html lang="fr">
      <body>
        <a className="skip-link" href="#contenu">
          Aller au contenu
        </a>
        <CartProvider>
          <Header />
          <main id="contenu" tabIndex={-1}>
            {children}
          </main>
          <Footer />
          <CookieConsent />
        </CartProvider>
      </body>
    </html>
  );
}
