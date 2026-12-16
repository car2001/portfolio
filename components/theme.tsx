'use client';
import type { Locale } from '../content/projects';
import { Icon } from './icon';

export function Theme({ locale }: {locale: Locale}) {
  const label = locale === 'es' ? 'Cambiar tema' : 'Switch color theme';
  return <button className="theme tool" type="button" aria-label={label} title={label} onClick={() => {
    const apply=()=>{
      const current=document.documentElement.dataset.theme ?? (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
      const next=current === 'light' ? 'dark' : 'light';
      document.documentElement.dataset.theme=next;
      try {localStorage.setItem('portfolio-theme',next);} catch {}
    };
    if (document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) void document.startViewTransition(apply).ready.catch(() => {});
    else apply();
  }}><span className="theme-light"><Icon name="moon"/></span><span className="theme-dark"><Icon name="sun"/></span></button>;
}