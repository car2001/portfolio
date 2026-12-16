import { notFound } from 'next/navigation';
import { Shell } from '../../../../components/shell';
import { Flow } from '../../../../components/flow';
import { headings, isLocale, projects } from '../../../../content/projects';
import { metadata } from '../../../../content/seo';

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
  return <Shell locale={locale} path={'projects/' + project.slug + '/'}><main className="frame case" id="main" tabIndex={-1}>
    <a className="back" href={'/' + locale + '/#projects'}><span aria-hidden="true">← </span>{t('Todos los proyectos','All projects')}</a>
    <header className="case-header"><p className="eyebrow">{t('Caso de estudio','Case study')} · {project.kind[locale]}</p><h1>{project.name}</h1><p className="hero-lead">{project.summary[locale]}</p>
      <h2 className="eyebrow">{t('Tecnologías','Technologies')}</h2><ul className="tags">{project.stack.map(item => <li key={item}>{item}</li>)}</ul>
    </header>
    <div className="case-grid">
      <nav className="contents" aria-label={t('En esta página','On this page')}><ul>{headings.map((heading,index) => <li key={heading.en}><a href={'#section-' + (index + 1)}>{heading[locale]}</a></li>)}</ul></nav>
      <div>{project.sections.map((section,index) => <section className="case-section" key={headings[index].en} id={'section-' + (index + 1)}>
        <h2>{headings[index][locale]}</h2><p>{section[locale]}</p>
        {index === 2 && project.flow && <Flow label={t('Flujo de arquitectura','Architecture flow')} steps={project.flow.map(step => step[locale])}/>}
        {index === 2 && project.secondaryFlow && <Flow label={t('Inferencia local independiente','Independent local inference')} steps={project.secondaryFlow.map(step => step[locale])}/>}
        {index === 3 && project.screenshot && <figure className="case-screenshot">
          <img src={project.screenshot.src} alt={project.screenshot.alt[locale]} width={1050} height={800} loading="lazy" decoding="async" />
          <figcaption>{project.screenshot.caption[locale]}</figcaption>
        </figure>}
      </section>)}
      <section className="case-section"><h2>{t('Repositorio y demostración','Repository and demo')}</h2>{project.url ? <a className="button" href={project.url}>{t('Ver repositorio público','View public repository')}</a> : <p>{t('Enlace público pendiente de verificación.','Public link pending verification.')}</p>}</section></div>
    </div>
  </main></Shell>;
}