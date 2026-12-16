import Link from 'next/link';
import {notFound} from 'next/navigation';
import {Flow} from '../../../../components/flow';
import {Icon} from '../../../../components/icon';
import {PageMotion} from '../../../../components/motion';
import {ProductGallery} from '../../../../components/product-gallery';
import {QipusMedia} from '../../../../components/qipus-media';
import {Shell} from '../../../../components/shell';
import {TechTags} from '../../../../components/tech-tags';
import {enterpriseProjects} from '../../../../content/career';
import {isLocale} from '../../../../content/projects';
import {qipusBrand,qipusLinks,qipusPath,qipusSlides} from '../../../../content/qipus';
import {metadata} from '../../../../content/seo';

type Props = {params:Promise<{locale:string}>};
const description = {
  es:'Mi contribución en WEDOX al desarrollo multiplataforma y la automatización tributaria de Qipus.',
  en:'My contribution at WEDOX to cross-platform development and tax automation for Qipus.',
};

export async function generateMetadata({params}:Props) {
  const {locale}=await params;
  if(!isLocale(locale)) notFound();
  return metadata(locale,qipusBrand+' | Carlos Pingo',description[locale],qipusPath);
}

export default async function QipusPage({params}:Props) {
  const {locale}=await params;
  const project=enterpriseProjects.find(item=>item.key==='quipus');
  if(!isLocale(locale)||!project) notFound();
  const t=(es:string,en:string)=>locale==='es'?es:en;
  const home='/'+locale+'/';
  return <Shell locale={locale} path={qipusPath}><main className="frame case product-page qipus-case" id="main" tabIndex={-1}>
    <PageMotion progress/>
    <Link className="back" href={home+'#enterprise-quipus'}><span aria-hidden="true">← </span>{t('Experiencia empresarial','Enterprise experience')}</Link>
    <header className="case-header product-head">
      <div><p className="eyebrow">{t('Experiencia profesional · Tributación','Professional experience · Tax technology')}</p><h1>{qipusBrand}</h1>
        <p className="hero-lead">{description[locale]}</p>
        <p className="enterprise-context">WEDOX · Full Stack Developer · {project.period[locale]}</p><TechTags items={project.stack}/>
      </div>
      <QipusMedia locale={locale}/>
    </header>
    <div className="case-grid product-grid">
      <nav className="contents" aria-label={t('En esta página','On this page')}><ul>
        <li><a href="#contribution">{t('Mi contribución','My contribution')}</a></li>
        <li><a href="#product">{t('Oferta actual','Current offering')}</a></li>
        <li><a href="#public-gallery">{t('Galería pública','Public gallery')}</a></li>
      </ul></nav>
      <div className="product-sections">
        <section className="case-section" id="contribution" data-reveal>
          <h2>{t('Mi contribución en WEDOX','My contribution at WEDOX')}</h2>
          <p>{project.summary[locale]}</p>
          <ul className="qipus-contribution">{project.details.map(item=><li key={item.en}>{item[locale]}</li>)}</ul>
          <Flow label={t('Flujo conceptual de la contribución','Conceptual workflow of the contribution')}
            steps={project.flow.map(step=>step[locale]).concat(t('Indicadores tributarios','Tax compliance indicators'))}
            nextLabel={t('Continúa en','Continues at')} endLabel={t('Salida del flujo','Workflow output')}
            descriptions={[
              t('Formularios dinámicos y componentes reutilizables en React Native, Expo y TypeScript.','Dynamic forms and reusable components in React Native, Expo and TypeScript.'),
              t('Desarrollo e integración con servicios .NET Core 8.','Development and integration with .NET Core 8 services.'),
              t('Extracción automatizada y procesamiento de información tributaria de SUNAT.','Automated extraction and processing of tax information from SUNAT.'),
              t('Los datos procesados alimentaron indicadores de cumplimiento.','The processed data fed tax compliance indicators.'),
            ]}/>
        </section>
        <section className="case-section" id="product" data-reveal>
          <h2>{t('Oferta actual de FINEFIS','Current FINEFIS offering')}</h2>
          <p>{t('FINEFIS presenta dos soluciones bajo la marca Qipus. Estas fichas describen la oferta pública actual.','FINEFIS presents two solutions under the Qipus brand. These cards describe the current public offering.')}</p>
          <div className="qipus-public">
            <article><h3>Qipus Contable</h3><p>{t('Contabilidad de varias empresas, registro de ventas y compras, asientos de diario y consulta para el dueño o administrador.','Multi-company accounting, sales and purchase records, journal entries and a read-only view for owners or managers.')}</p>
              <div className="qipus-demo-links"><a className="button" href={qipusLinks.contable}>qipus.app <Icon name="external"/></a><a className="button" href={qipusLinks.contableInfo}>{t('Ficha oficial','Official overview')}</a></div>
            </article>
            <article><h3>Qipus SIRE</h3><p>{t('Descarga de comprobantes electrónicos de SUNAT, revisión de glosas, exportación y preliquidación.','Electronic receipt downloads from SUNAT, item descriptions, export and preliminary tax calculations.')}</p>
              <div className="qipus-demo-links"><a className="button" href={qipusLinks.sire}>qipus.com <Icon name="external"/></a><a className="button" href={qipusLinks.sireInfo}>{t('Ficha oficial','Official overview')}</a></div>
            </article>
          </div>
        </section>
        <section className="case-section" id="public-gallery" data-reveal>
          <h2>{t('Galería pública','Public gallery')}</h2>
          <p>{t('Material de la presentación comercial y pantallas públicas de acceso.','Commercial material and public sign-in screens.')}</p>
          <ProductGallery slides={qipusSlides} locale={locale}/>
        </section>
      </div>
    </div>
    <Link className="next-project" href={home+'#experience'}><span><span className="eyebrow">{t('Volver a','Back to')}</span><strong>{t('Experiencia empresarial','Enterprise experience')}</strong></span><Icon name="arrow"/></Link>
  </main></Shell>;
}