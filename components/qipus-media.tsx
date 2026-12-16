import type { Locale } from '../content/projects';
import {qipusSlides} from '../content/qipus';

export function QipusMedia({locale}: {locale:Locale}) {
  const [desktop,mobile]=qipusSlides;
  return <figure className="qipus-stage">
    <div className="qipus-wordmark" role="img" aria-label="Qipus by FINEFIS">
      <img src="/projects/qipus/logo.webp" alt="" width={32} height={33}/><span aria-hidden="true">ipus <small>by FINEFIS</small></span>
    </div>
    <div className="qipus-screen-pair">
      <img src={desktop.src} alt={desktop.title[locale]} width={desktop.width} height={desktop.height} loading="lazy"/>
      <img src={mobile.src} alt={mobile.title[locale]} width={mobile.width} height={mobile.height} loading="lazy"/>
    </div>
    <figcaption>{locale==='es'?'Presentación oficial y acceso web móvil de Qipus Contable.':'Official Qipus Contable overview and mobile web sign-in.'}</figcaption>
  </figure>;
}