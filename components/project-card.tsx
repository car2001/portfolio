import Link from 'next/link';
import { ProductMedia } from './product-media';
import { TechTags } from './tech-tags';
import { Icon } from './icon';
import { type Locale, projects } from '../content/projects';
import { getShowcase } from '../content/showcase';


export function ProjectCard({project,locale}: {project:(typeof projects)[number];locale:Locale}) {
  const es=locale==='es';
  const showcase=getShowcase(project.slug);
  const official=showcase?.links?.[0];
  const preview=showcase?.slides?.[project.slug==='menu360'?5:0];
  const tax=project.slug==='quipuk';
  const vision=project.slug==='deteccion-plagas-apio';
  return <article className={'project product-card product-' + project.slug} data-reveal data-spotlight>
    <ProductMedia slug={project.slug} locale={locale}/>
    <div className="project-info"><p className="eyebrow">{tax ? (es?'Proyecto empresarial · Tributación':'Enterprise project · Tax technology') : project.kind[locale]}</p>
      <h3>{project.name}</h3>
      {tax && <p className="enterprise-context">Full Stack Developer</p>}
      <p>{tax ? (es?'Construí formularios dinámicos y APIs de importación tributaria con React Native y NestJS. Integré SUNAT, implementé cálculos y validaciones y automaticé flujos con Playwright.':'I built dynamic forms and tax-data import APIs with React Native and NestJS. I integrated SUNAT, implemented calculation and validation, and automated workflows with Playwright.') : project.summary[locale]}</p>
      <TechTags items={vision ? ['React','Python','PyTorch','YOLOv5','Roboflow'] : tax ? ['React Native','TypeScript','NestJS','Playwright','REST'] : project.stack.slice(0,5)}/>
      {preview && <details className="project-preview"><summary>{es?'Abrir vista previa':'Open preview'}<Icon name="arrow"/></summary>
        <figure><img src={preview.src} alt={preview.title[locale]} width={preview.width} height={preview.height} loading="lazy"/><figcaption>{preview.caption[locale]}</figcaption></figure>
      </details>}
      <div className="project-actions">
        <Link href={'/' + locale + '/projects/' + project.slug + '/'}>{es?'Ver proyecto':'View project'} <span className="sr-only">{project.name}</span><Icon name="arrow"/></Link>
        {official && <a href={official.href}>{official.title[locale]} <Icon name="external"/></a>}
        {project.url && <a href={project.url}>{es?'Repositorio':'Repository'} <Icon name="external"/></a>}
      </div>
    </div>
  </article>;
}