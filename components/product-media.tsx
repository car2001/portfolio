import { menuSlides, apioSlides } from '../content/showcase';
import type { Locale } from '../content/projects';

export function ProductMedia({ slug, locale }: {slug: string; locale: Locale}) {
  const es = locale === 'es';
  if (slug === 'menu360') return <div className="product-media media-menu" aria-hidden="true">
    <div className="browser-mock"><div><i/><i/><i/><span>Menú360</span></div><img alt="" src={menuSlides[0].src} width={menuSlides[0].width} height={menuSlides[0].height} loading="lazy"/></div>
    <div className="menu-phone"><img alt="" src={menuSlides[5].src} width={430} height={900} loading="lazy"/></div>
  </div>;
  if (slug === 'quipuk') return <div className="product-media media-quipuk" aria-hidden="true">
    <div className="quipuk-wordmark">quipuk<span>.</span></div>
    <div className="quipuk-phones"><div className="quipuk-phone"><b>{es?'Movimientos':'Transactions'}</b><i/><i/><i/><i/></div><div className="quipuk-phone"><b>{es?'Declaraciones':'Tax filings'}</b><small>SUNAT</small><i/><i/><i/></div></div>
  </div>;
  if (slug === 'file-management-api') return <div className="product-media media-api" aria-hidden="true"><div className="api-preview"><div>File Management API<span>HTTP</span></div><code><span>POST</span> /api/files/upload</code><code><span>GET</span> /api/files/&#123;id&#125;/download</code><code><span>DELETE</span> /api/files/&#123;id&#125;</code></div></div>;
  if (slug === 'deteccion-plagas-apio') return <div className="product-media media-apio" aria-hidden="true"><img src={apioSlides[0].src} alt="" width={1440} height={1480} loading="lazy"/><span>{es?'Inferencia guardada':'Recorded inference'}</span></div>;
  return null;
}