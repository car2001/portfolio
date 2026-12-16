import type { Metadata } from 'next';
import { type Locale } from './projects';
import { brand, links, name } from './profile';

const configured = process.env.SITE_URL;
export const site = configured ? new URL(configured) : undefined;
if (site && (site.protocol !== 'https:' || site.pathname !== '/' || site.search || site.hash || site.username || site.password || site.hostname.endsWith('.example'))) {
  throw new Error('SITE_URL must be the public HTTPS origin.');
}

export function metadata(locale: Locale, title: string, description: string, path = ''): Metadata {
  const href = '/' + locale + '/' + path;
  const image = '/brand/og-' + locale + '-1200x630.png';
  return {
    title, description, authors: [{ name }],
    robots: site ? { index: true, follow: true } : { index: false, follow: false },
    alternates: site ? { canonical: href, languages: { es: '/es/' + path, en: '/en/' + path, 'x-default': '/es/' + path } } : undefined,
    openGraph: {
      type: 'website', title, description, siteName: brand.name,
      locale: locale === 'es' ? 'es_PE' : 'en_US',
      alternateLocale: locale === 'es' ? 'en_US' : 'es_PE',
      ...(site ? { url: href, images: [{ url: image, width: 1200, height: 630, alt: brand.title }] } : {}),
    },
    twitter: { card: 'summary_large_image', title, description, ...(site ? { images: [image] } : {}) },
  };
}

export function profileSchema(locale: Locale) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: brand.name,
    alternateName: name,
    jobTitle: 'Software Engineer',
    description: brand.description[locale],
    email: brand.email,
    sameAs: [links.github, links.linkedin],
    alumniOf: {'@type': 'CollegeOrUniversity', name: 'Universidad Nacional de Trujillo'},
    ...(site ? {url: new URL('/' + locale + '/',site).href, image: new URL('/brand/avatar-1024.png',site).href} : {}),
  };
}