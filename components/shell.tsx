import type { ReactNode } from 'react';
import { otherLocale, pair, type Locale } from '../content/projects';
import { brand, links } from '../content/profile';
import { Icon } from './icon';
import { Theme } from './theme';
import { MotionPreferences } from './motion-preferences';

const navigation = [
  ['experience', pair('Experiencia','Experience')],
  ['projects', pair('Proyectos','Projects')],
  ['about', pair('Perfil','About')],
  ['contact', pair('Contacto','Contact')],
] as const;


export function Shell({ locale, children, path = '' }: {locale: Locale; children: ReactNode; path?: string}) {
  const alternate = otherLocale(locale);
  const home = '/' + locale + '/';
  const es = locale === 'es';
  return <>
    <a className="skip" href="#main">{es ? 'Saltar al contenido' : 'Skip to content'}</a>
    <header className="top"><div className="frame nav">
      <a className="brand" href={home}><span className="monogram monogram-dark"><img src="/brand/monogram.svg" alt="" width={38} height={38}/></span><span className="monogram monogram-light"><img src="/brand/monogram-light.svg" alt="" width={38} height={38}/></span><span>{brand.name}</span></a>
      <nav aria-label={es ? 'Principal' : 'Main'}>{navigation.map(([id,label]) => <a key={id} href={home + '#' + id}>{label[locale]}</a>)}</nav>
      <div className="tools">
        <a className="tool nav-social" href={links.github} aria-label="GitHub"><Icon name="github"/></a>
        <a className="tool language" lang={alternate} hrefLang={alternate} href={'/' + alternate + '/' + path}>{alternate === 'en' ? 'English' : 'Español'}</a>
        <Theme locale={locale}/>
      </div>
    </div></header>
    {children}
    <footer className="frame footer">
      <a className="brand" href={home}><span className="monogram monogram-dark"><img src="/brand/monogram.svg" alt="" width={38} height={38}/></span><span className="monogram monogram-light"><img src="/brand/monogram-light.svg" alt="" width={38} height={38}/></span><span>{brand.name}</span></a>
      <div className="footer-identity"><p>Software Engineer · {es ? 'Perú' : 'Peru'}</p><a className="footer-email" href={'mailto:' + brand.email}><Icon name="mail"/>{brand.email}</a></div>
      <nav aria-label={es ? 'Redes profesionales' : 'Professional networks'}>
        <a className="tool" href={links.github} aria-label="GitHub"><Icon name="github"/></a>
        <a className="tool" href={links.linkedin} aria-label="LinkedIn"><Icon name="linkedin"/></a>
      </nav>
      <MotionPreferences locale={locale}/>
    </footer>
  </>;
}