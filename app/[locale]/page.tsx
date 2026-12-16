import { notFound } from 'next/navigation';
import { Shell } from '../../components/shell';
import { CopyEmail } from '../../components/copy-email';
import { Icon } from '../../components/icon';
import { EnterpriseExperience } from '../../components/enterprise';
import { ProjectCard } from '../../components/project-card';
import { TechnologyEcosystem } from '../../components/technology-ecosystem';
import { HeroAtmosphere } from '../../components/hero-atmosphere';
import { careerFacts } from '../../content/career';
import { EngineeringPanel } from '../../components/engineering-panel';
import { PageMotion } from '../../components/motion';
import { isLocale, projects } from '../../content/projects';
import { brand, links, name } from '../../content/profile';
import { metadata } from '../../content/seo';

type Props = {params: Promise<{locale: string}>};
export async function generateMetadata({params}: Props) {
  const {locale} = await params;
  if (!isLocale(locale)) notFound();
  return metadata(locale, brand.title, brand.description[locale]);
}

export default async function Home({params}: Props) {
  const {locale} = await params;
  if (!isLocale(locale)) notFound();
  const t = (es: string, en: string) => locale === 'es' ? es : en;
  const quipuk=projects.find(project=>project.slug==='quipuk');
  const personal=projects.filter(project=>project.slug==='menu360'||project.slug==='file-management-api');
  const research=projects.find(project=>project.slug==='deteccion-plagas-apio');
  return <Shell locale={locale}><main id="main" tabIndex={-1} className="v3-home"><PageMotion/>
    <section className="hero frame" data-spotlight aria-labelledby="intro">
      <HeroAtmosphere/>
      <div className="hero-copy">
        <p className="eyebrow hero-role"><span className="dot" aria-hidden="true"/> Software Engineer · {t('Perú','Peru')}</p>
        <h1 id="intro" className="hero-name"><span className="hero-name-line hero-name-first"><span>Carlos</span></span>{' '}<span className="hero-name-line"><span>Pingo<span className="hero-period">.</span></span></span></h1>
        <p className="hero-tagline">{brand.tagline[locale]}</p><p className="hero-lead">{brand.description[locale]}</p>
        <div className="actions">
          <a className="button primary" href="#projects">{t('Explorar proyectos','Explore projects')} <Icon name="arrow"/></a>
          <a className="button" href="/cv-carlos-pingo.pdf" download><Icon name="download"/>{t('Descargar CV','Download résumé')}</a>
        </div>
        <div className="hero-networks">
          <a className="tool" href={links.github} aria-label="GitHub"><Icon name="github"/></a>
          <a className="tool" href={links.linkedin} aria-label="LinkedIn"><Icon name="linkedin"/></a>
          <a className="tool" href={'mailto:' + brand.email} aria-label={t('Correo electrónico','Email')}><Icon name="mail"/></a>
        </div>
      </div>
      <EngineeringPanel locale={locale}/>
      <dl className="hero-facts career-facts" aria-label={t('Datos profesionales','Professional details')} data-reveal>
        <div><dt>{t('Trayectoria profesional','Professional background')}</dt><dd>2022<small className='facts-university'>{careerFacts.start[locale]}</small></dd></div>
        <div><dt>{careerFacts.impact.label[locale]}</dt><dd className="career-metric">{careerFacts.impact.value}</dd></div>
        <div><dt>{t('Especialización','Specialization')}</dt><dd>Java &amp; .NET<small className='facts-university'>{t('Arquitectura de software','Software architecture')}</small></dd></div>
        <div><dt>{t('Formación','Education')}</dt><dd>UNT · 2024<small className="facts-university">{careerFacts.education[locale]}</small></dd></div>
      </dl>
    </section>
    <EnterpriseExperience locale={locale} quipuk={quipuk && <ProjectCard project={quipuk} locale={locale}/>}/>
    <div id="projects" className="frame band">
      <section className="portfolio-group" aria-labelledby="products-title">
        <p className="eyebrow">{t('Trabajo seleccionado','Selected work')}</p>
        <h2 id="products-title">{t('Productos propios e ingeniería','Independent products and engineering')}</h2>
        <div className="project-list product-list">{personal.map(project=><ProjectCard key={project.slug} project={project} locale={locale}/>)}</div>
      </section>
      {research && <section className="portfolio-group research-grid" aria-labelledby="research-title">
        <h2 id="research-title">{t('Investigación e inteligencia artificial','Research and artificial intelligence')}</h2>
        <ProjectCard project={research} locale={locale}/>
      </section>}
    </div>
    <section id="about" className="frame band" aria-labelledby="about-title">
      <div className="experience-about" data-reveal>
        <div className="profile-intro"><img className="profile-brand" src="/brand/monogram.svg" width={62} height={62} alt=""/>
          <p className="eyebrow">{t('Perfil profesional','Professional profile')}</p><h2 id="about-title">{t('Sobre mí','About me')}</h2><p className="profile-name">{name}</p>
          <p>{t('Construyo sistemas empresariales y productos propios. Mi trabajo abarca microservicios, integraciones, seguridad y automatización, desde la facturación electrónica hasta flujos tributarios y crediticios. También exploro la visión por computadora aplicada a problemas concretos.','I build enterprise systems and independent products. My work spans microservices, integrations, security and automation across electronic invoicing, tax and credit workflows. I also explore computer vision applied to practical problems.')}</p>
        </div>
        <div className="experience-facts">
          <div><h3>{t('Educación','Education')}</h3><p>{careerFacts.education[locale]}<br/>{careerFacts.university} · {t('Perú','Peru')}</p></div>
          <div><h3>{t('Idiomas','Languages')}</h3><p>{careerFacts.languages[locale]}</p></div>
          <div><h3>{t('Cursos técnicos','Technical learning')}</h3><p>{careerFacts.learning}</p></div>
        </div>
      </div>
      <TechnologyEcosystem locale={locale}/>
    </section>
    <section id="contact" className="frame contact brand-contact" data-reveal aria-labelledby="contact-title">
      <div><p className="eyebrow">{t('Contacto','Contact')}</p><h2 id="contact-title">{t('Construyamos algo juntos.', "Let's build something together.")}</h2>
        <p>{t('Estoy interesado en oportunidades de ingeniería de software, colaboración en proyectos tecnológicos y desarrollo de soluciones que generen valor real.','I am interested in software engineering opportunities, collaborating on technology projects, and building solutions that create real value.')}</p>
      </div>
      <div>
        <CopyEmail email={brand.email} locale={locale}/>
        <div className="actions">
          <a className="button" href={links.github}><Icon name="github"/>GitHub</a>
          <a className="button" href={links.linkedin}><Icon name="linkedin"/>LinkedIn</a>
          <a className="button" href="/cv-carlos-pingo.pdf" download><Icon name="download"/>{t('Descargar CV','Download résumé')}</a>
        </div>
      </div>
    </section>
  </main></Shell>;
}