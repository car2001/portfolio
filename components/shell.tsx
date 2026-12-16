import type { ReactNode } from 'react';
import { otherLocale, pair, type Locale } from '../content/projects';
import { Theme } from './theme';

export const navigation = [
  ['projects', pair('Proyectos','Projects')],
  ['about', pair('Perfil','About')],
  ['contact', pair('Contacto','Contact')],
] as const;

export const themeScript = "try{var t=localStorage.getItem('portfolio-theme');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t}catch{}";

export function Shell({ locale, children, path = '' }: {locale: Locale; children: ReactNode; path?: string}) {
  const alternate = otherLocale(locale);
  const home = '/' + locale + '/';
  return <>
    <script dangerouslySetInnerHTML={{__html: themeScript}} />
    <a className="skip" href="#main">{locale === 'es' ? 'Saltar al contenido' : 'Skip to content'}</a>
    <header className="top"><div className="frame nav">
      <a className="brand" href={home}><span className="monogram" aria-hidden="true">CP</span><span>Carlos Pingo</span></a>
      <nav aria-label={locale === 'es' ? 'Principal' : 'Main'}>{navigation.map(([id,label]) => <a key={id} href={home + '#' + id}>{label[locale]}</a>)}</nav>
      <div className="tools"><a className="tool language" lang={alternate} hrefLang={alternate} href={'/' + alternate + '/' + path}>{alternate === 'en' ? 'English' : 'Español'}</a><Theme locale={locale}/></div>
    </div></header>
    {children}
    <footer className="frame footer"><span>Carlos Alberto Pingo Aguilar</span><a href="#main">{locale === 'es' ? 'Volver arriba' : 'Back to top'} <span aria-hidden="true">↑</span></a></footer>
  </>;
}