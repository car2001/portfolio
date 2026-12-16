import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Shell } from '../../../../components/shell';
import { EngineeringDecisions, TenantBoundary } from '../../../../components/engineering-decisions';
import { Flow } from '../../../../components/flow';
import { Icon } from '../../../../components/icon';
import { ProductMedia } from '../../../../components/product-media';
import { ProductGallery, ImageCompare } from '../../../../components/product-gallery';
import { QuipukFeatures } from '../../../../components/quipuk-features';
import { HttpExample } from '../../../../components/http-example';
import { PageMotion } from '../../../../components/motion';
import { TechTags } from '../../../../components/tech-tags';
import { isLocale, pair, projects } from '../../../../content/projects';
import { apioSlides, getShowcase } from '../../../../content/showcase';
import { narratives } from '../../../../content/engineering';
import { flowRoles } from '../../../../content/flow-roles';
import { metadata } from '../../../../content/seo';

const demoContext: Readonly<Record<string,ReturnType<typeof pair>>> = {
  menu360: pair(
    'La demostración usa un restaurante ficticio y muestra el recorrido desde el catálogo hasta una carta publicada para escritorio y móvil.',
    'The demo uses a fictional restaurant and shows the workflow from catalog to a published menu on desktop and mobile.',
  ),
  'file-management-api': pair(
    'La galería muestra Swagger ejecutado con PostgreSQL y Redis de demostración. Las peticiones y respuestas ilustran el contrato HTTP.',
    'The gallery shows Swagger running with demo PostgreSQL and Redis. Requests and responses illustrate the HTTP contract.',
  ),
  quipuk: pair(
    'El cliente configura preguntas y transforma respuestas. La prueba de concepto de NestJS muestra contratos de cálculo y servicios tributarios.',
    'The client configures questions and transforms answers. The NestJS proof of concept shows calculation contracts and tax services.',
  ),
  'deteccion-plagas-apio': pair(
    'La comparación usa la misma foto y una salida anotada conservada en el repositorio Python. La etiqueta indica la confianza de esa detección.',
    'The comparison uses the same photo and an annotated output stored in the Python repository. The label indicates confidence for that detection.',
  ),
};

type Props = {params: Promise<{locale: string; slug: string}>};
export const generateStaticParams = () => projects.map(({slug}) => ({slug}));
export const dynamicParams = false;

async function getProject({params}: Props) {
  const {locale, slug} = await params;
  const project = projects.find(candidate => candidate.slug === slug);
  if (!isLocale(locale) || !project) notFound();
  return {locale, project};
}

export async function generateMetadata(props: Props) {
  const {locale, project} = await getProject(props);
  return metadata(locale, project.name + ' | Carlos Pingo', project.summary[locale], 'projects/' + project.slug + '/');
}

export default async function CaseStudy(props: Props) {
  const {locale, project} = await getProject(props);
  const t = (es: string, en: string) => locale === 'es' ? es : en;
  const display = getShowcase(project.slug);
  const narrative = narratives[project.slug];
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  const home = '/' + locale + '/';
  const api = project.slug === 'file-management-api';
  const apio = project.slug === 'deteccion-plagas-apio';
  const quipuk = project.slug === 'quipuk';
  const demo = Boolean(display?.slides || display?.links || api);
  const flowLabels = {nextLabel:t('Siguiente etapa:','Next stage:'),endLabel:t('Fin de este flujo.','End of this flow.')};

  return <Shell locale={locale} path={'projects/' + project.slug + '/'}>
    <main className="frame case product-page" id="main" tabIndex={-1}>
      <PageMotion progress/>
      <Link className="back" href={home + '#projects'}><span aria-hidden="true">← </span>{t('Todos los proyectos','All projects')}</Link>
      <header className="case-header product-head">
        <div>
          <p className="eyebrow">{project.kind[locale]}</p><h1>{project.name}</h1><p className="hero-lead">{project.summary[locale]}</p>
          <TechTags items={project.stack}/>
          {display?.focus && <div className="case-focus"><h2 className="eyebrow">{quipuk ? t('Mi contribución','My contribution') : t('Enfoque del proyecto','Project focus')}</h2><p>{display.focus[locale]}</p></div>}
        </div>
        <ProductMedia slug={project.slug} locale={locale}/>
      </header>
      <div className="case-grid product-grid">
        <nav className="contents" aria-label={t('En esta página','On this page')}><ul>
          <li><a href="#features">{t('El desafío','The challenge')}</a></li>
          {demo && <li><a href="#product-demo">{t('Demostración','Demonstration')}</a></li>}
          <li><a href="#architecture">{t('Arquitectura','Architecture')}</a></li>
          {narrative && <li><a href="#engineering">{t('Decisiones','Decisions')}</a></li>}
        </ul></nav>
        <div className="product-sections">
          <section className="case-section" id="features" data-reveal>
            <div className="case-story">
              <div><h2>{t('El desafío','The challenge')}</h2><p>{narrative?.challenge[locale] ?? project.sections[0][locale]}</p></div>
              <div><h2>{t('Cómo lo construí','How I built it')}</h2><p>{narrative?.built[locale] ?? project.sections[1][locale]}</p></div>
            </div>
            {display?.features && <ul className="feature-strip">{display.features.map((feature,index) => <li key={feature.en}><Icon name={index === 0 ? 'code' : index === 1 ? 'layers' : 'command'}/><strong>{feature[locale]}</strong></li>)}</ul>}
          </section>
          {demo && <section className="case-section" id="product-demo" data-reveal>
            <h2>{api ? t('Contrato HTTP','HTTP contract') : t('Demostración','Demonstration')}</h2>
            {apio && <ImageCompare original={apioSlides[1]} result={apioSlides[0]} locale={locale}/>}
            {display?.slides && <ProductGallery slides={display.slides} locale={locale}/>}
            {api && <HttpExample locale={locale}/>}
            {demoContext[project.slug] && <p>{demoContext[project.slug][locale]}</p>}
            {project.url && <a className="button" href={project.url}>{t('Ver repositorio público','View public repository')} <Icon name="external"/></a>}
            {quipuk && <QuipukFeatures locale={locale}/>}
            {display?.links && <div className="official-links">
              <p>{t('El sitio y las tiendas oficiales reúnen capturas y material del producto.','The official site and stores host product screenshots and promotional material.')}</p>
              <ul>{display.links.map(link => <li key={link.href}><a className="button" href={link.href}>{link.title[locale]} <Icon name="external"/></a></li>)}</ul>
            </div>}
          </section>}
          <section className="case-section" id="architecture" data-reveal>
            <h2>{t('Arquitectura del sistema','System architecture')}</h2>
            {project.slug === 'menu360' && <TenantBoundary locale={locale}/>}
            {narrative ? narrative.flows.map((flow,index) => <Flow key={flow.label.en} label={flow.label[locale]} steps={flow.steps.map(step => step[locale])} descriptions={flowRoles[project.slug]?.[index]?.map(role=>role[locale])} {...flowLabels}/>) :
              project.flow && <Flow label={t('Flujo principal','Main flow')} steps={project.flow.map(step => step[locale])} {...flowLabels}/>}
          </section>
          {narrative && <section className="case-section" id="engineering" data-reveal>
            <h2>{t('Decisiones clave','Key decisions')}</h2>
            <EngineeringDecisions decisions={narrative.decisions} locale={locale}/>
          </section>}

        </div>
      </div>
      <Link href={home + 'projects/' + next.slug + '/'} className="next-project" data-reveal>
        <span><span className="eyebrow">{t('Siguiente proyecto','Next project')}</span><strong>{next.name}</strong></span><Icon name="arrow"/>
      </Link>
    </main>
  </Shell>;
}