import type { MetadataRoute } from 'next';
import { site } from '../content/seo';
export const dynamic = 'force-static';
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: '*', allow: '/' }, ...(site ? { sitemap: new URL('/sitemap.xml', site).href } : {}) };
}