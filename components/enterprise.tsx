import type { ReactNode } from 'react';
import Link from 'next/link';
import { QipusMedia } from './qipus-media';
import { qipusBrand, qipusPath } from '../content/qipus';
import { enterpriseProjects } from '../content/career';
import type { Locale } from '../content/projects';
import { TechTags } from './tech-tags';
import { Icon } from './icon';
import { OrganizationMark } from './organization-mark';
import { CareerTimeline } from './career-timeline';
import { EnterpriseVisual } from './enterprise-visual';

export function EnterpriseExperience({locale,quipuk}: {locale:Locale;quipuk:ReactNode}) {
  const t=(es:string,en:string)=>locale==='es'?es:en;
  return <section id="experience" className="frame band enterprise" aria-labelledby="enterprise-title">
    <div className="section-head" data-reveal><div><p className="eyebrow">{t('Trayectoria profesional','Professional background')}</p><h2 id="enterprise-title">{t('Experiencia y proyectos empresariales','Professional experience and enterprise projects')}</h2></div><p>{t('Modernización de sistemas, integración de servicios y automatización de procesos de negocio.','System modernization, service integration and business process automation.')}</p></div>
    <CareerTimeline locale={locale}/>
    <div className="enterprise-grid">
      {enterpriseProjects.map(project=><article key={project.key} id={'enterprise-' + project.key} className={'enterprise-card enterprise-' + project.key} data-reveal aria-labelledby={project.key + '-title'}>
        <header className="enterprise-card-head"><div><p className="eyebrow">{project.category[locale]}</p><h3 id={project.key + '-title'}>{project.key === 'quipus' ? qipusBrand : project.name} <span>{project.title[locale]}</span></h3></div>{project.key !== 'quipus' && <OrganizationMark id={project.key} name={project.name}/>}</header>
        <p className="enterprise-context">{project.owner} <span aria-hidden="true">·</span> Full Stack Developer <span aria-hidden="true">·</span> {project.period[locale]}</p>
        <p>{project.summary[locale]}</p>
        {project.key === 'quipus' ? <div className="qipus-card"><QipusMedia locale={locale}/><Link href={'/'+locale+'/'+qipusPath} className="button">{t('Ver proyecto Qipus','View Qipus project')} <Icon name="arrow"/></Link></div> : <EnterpriseVisual project={project} locale={locale}/>}
        <details className="enterprise-details">
          <summary>{project.highlight[locale]}<span aria-hidden="true"><Icon name="arrow"/></span></summary>
          <ul>{project.details.map(item=><li key={item.en}>{item[locale]}</li>)}</ul>
          <TechTags items={project.stack}/>
        </details>
      </article>)}
      <div className="enterprise-quipuk">{quipuk}</div>
    </div>
  </section>;
}