import type { ReactNode } from 'react';
import { notFound } from 'next/navigation';
import { isLocale, locales } from '../../content/projects';
import { site, profileSchema } from '../../content/seo';
import { preferencesBootstrap } from '../../content/preferences-bootstrap';
import '@fontsource-variable/inter';
import '@fontsource-variable/space-grotesk';
import '@fontsource/ibm-plex-mono/latin-400.css';
import '../style.css';
import '../product.css';
import '../engineering.css';
import '../brand.css';
import '../career.css';
import '../experience.css';
import '../refinement.css';

export const generateStaticParams = () => locales.map(locale => ({ locale }));
export const dynamicParams = false;
export const metadata = { metadataBase: site, icons: { icon: '/brand/favicon.svg' } };

export default async function Layout({ children, params }: {children: ReactNode; params: Promise<{locale: string}>}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <html lang={locale} suppressHydrationWarning>
    <head>
      <script id="portfolio-preferences" dangerouslySetInnerHTML={{__html:preferencesBootstrap}}/>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(profileSchema(locale)).replace(/</g,'\\u003c')}}/>
    </head>
    <body>{children}</body>
  </html>;
}