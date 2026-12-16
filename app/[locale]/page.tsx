import { notFound } from 'next/navigation';
import { Shell } from '../../components/shell';
import { isLocale, pair, projects } from '../../content/projects';
import { experience, links, name, skills } from '../../content/profile';
import { metadata } from '../../content/seo';

type Props = {params: Promise<{locale: string}>};
const intro = pair(
  'Ingeniero de Sistemas en Perú. Desarrollo aplicaciones full stack con foco en backend, arquitectura de software y automatización.',
  'Systems engineer based in Peru. I build full-stack applications with a focus on backend engineering, software architecture and automation.',
);
export async function generateMetadata({params}: Props) {
  const {locale} = await params;
  if (!isLocale(locale)) notFound();
  return metadata(locale, 'Carlos Pingo | Software Engineer', intro[locale]);
}

export default async function Home({params}: Props) {
  const {locale} = await params;
  if (!isLocale(locale)) notFound();
  const t = (es: string, en: string) => locale === 'es' ? es : en;
  return <Shell locale={locale}><main id="main" tabIndex={-1} className="frame">
    <section className="hero" aria-labelledby="intro">
      <div>
        <p className="eyebrow hero-role"><span className="dot" aria-hidden="true"/> SOFTWARE ENGINEER · PERÚ</p>
        <h1 id="intro">Carlos <em>Pingo<span>.</span></em></h1>
        <p className="hero-lead">{intro[locale]}</p>
        <div className="actions"><a className="button primary" href="#projects">{t('Explorar proyectos','Explore projects')} <span aria-hidden="true">↓</span></a>
          <a className="button" href="/cv-carlos-pingo.pdf" download>{t('Descargar CV','Download résumé')} <span aria-hidden="true">↗</span></a></div>
      </div>
      <aside className="signature" aria-label={t('Áreas de trabajo','Focus areas')}>
        <div className="signature-art" aria-hidden="true"><i/><i/><i/><i/><b>CP</b></div>
        <ul><li>Backend</li><li>{t('Arquitectura','Architecture')}</li><li>{t('Automatización','Automation')}</li></ul>
      </aside>
    </section>
    <section id="projects" className="band" aria-labelledby="projects-title">
      <div className="section-head"><div><p className="eyebrow">{t('Trabajo seleccionado','Selected work')}</p><h2 id="projects-title">{t('Proyectos destacados','Featured projects')}</h2></div><p>{t('Casos de estudio basados en la implementación revisada.','Case studies grounded in the reviewed implementation.')}</p></div>
      <div className="project-list">{projects.map(project => <article key={project.slug} className={'project ' + project.slug}>
        <div className="project-mark" aria-hidden="true"><span>{project.slug === 'menu360' ? 'M' : project.slug === 'quipuk' ? 'Q' : project.slug === 'deteccion-plagas-apio' ? 'A' : '{ }'}</span></div>
        <div className="project-info"><p className="eyebrow">{project.kind[locale]}</p><h3><a href={'/' + locale + '/projects/' + project.slug + '/'}>{project.name}<span className="project-arrow" aria-hidden="true">↗</span></a></h3><p>{project.summary[locale]}</p><ul className="tags">{project.stack.map(item => <li key={item}>{item}</li>)}</ul></div>
      </article>)}</div>
    </section>
    <section id="about" className="band profile-grid" aria-labelledby="about-title">
      <div><p className="eyebrow">{t('Perfil profesional','Professional profile')}</p><h2 id="about-title">{t('Sobre mí','About me')}</h2><p>{name}</p><p>{t('Me interesa cómo una decisión de arquitectura afecta el trabajo cotidiano de quienes usan y mantienen un sistema. Mis áreas de interés incluyen la automatización y la inteligencia artificial aplicada.','I’m interested in how architectural decisions affect the people who use and maintain a system every day. My interests include automation and applied artificial intelligence.')}</p>
        <h3>{t('Educación','Education')}</h3><p>{t('Ingeniería de Sistemas','Systems Engineering')}<br/>Universidad Nacional de Trujillo · Perú</p></div>
      <div><h3>{t('Experiencia profesional','Professional experience')}</h3><ol className="timeline">{experience.map(job => <li key={job.role.en}><p className="eyebrow">{job.dates[locale]}</p><h4>{job.role[locale]}</h4><p>{job.summary[locale]}</p></li>)}</ol>
        <h3>{t('Competencias técnicas','Technical skills')}</h3><dl className="skills">{skills.map(skill => {const title = typeof skill.title === 'string' ? skill.title : skill.title[locale]; return <div key={title}><dt>{title}</dt><dd>{skill.items}</dd></div>;})}</dl></div>
    </section>
    <section id="contact" className="contact" aria-labelledby="contact-title"><div><p className="eyebrow">{t('Contacto','Contact')}</p><h2 id="contact-title">{t('Conversemos.','Let’s talk.')}</h2><p>{t('Puedes escribirme por LinkedIn.','You can reach me on LinkedIn.')}</p></div><div className="actions"><a className="button primary" href={links.linkedin}>LinkedIn <span aria-hidden="true">↗</span></a><a className="button" href={links.github}>GitHub <span aria-hidden="true">↗</span></a></div></section>
  </main></Shell>;
}