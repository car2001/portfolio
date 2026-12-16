import type { ReactNode } from 'react';
import { notFound } from 'next/navigation';
import { isLocale, locales } from '../../content/projects';
import { site } from '../../content/seo';
import '@fontsource-variable/inter';
import '@fontsource-variable/manrope';
import '../style.css';

export const generateStaticParams = () => locales.map(locale => ({ locale }));
export const dynamicParams = false;
export const metadata = { metadataBase: site, icons: { icon: '/icon.svg' } };

export default async function Layout({ children, params }: {children: ReactNode; params: Promise<{locale: string}>}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <html lang={locale} suppressHydrationWarning><body>{children}</body></html>;
}