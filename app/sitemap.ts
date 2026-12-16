import type { MetadataRoute } from 'next';
import { locales, projects } from '../content/projects';
import { site } from '../content/seo';
import { qipusPath } from '../content/qipus';

export const dynamic = 'force-static';
export default function sitemap(): MetadataRoute.Sitemap {
  const origin = site?.origin;
  if (!origin) return [];
  return ['', qipusPath, ...projects.map(project => 'projects/' + project.slug + '/')].flatMap(path => {
    const es = origin + '/es/' + path;
    const en = origin + '/en/' + path;
    return locales.map(locale => ({url: locale === 'es' ? es : en, alternates: { languages: { es, en, 'x-default': es } }}));
  });
}