'use client';
import { useState } from 'react';
import type { Locale } from '../content/projects';

export function Theme({ locale }: {locale: Locale}) {
  const [theme, setTheme] = useState<string>();
  const label = locale === 'es' ? 'Cambiar tema' : 'Switch color theme';
  return <button className="theme tool" type="button" aria-label={label} title={label}
    data-choice={theme} onClick={() => {
      const current = document.documentElement.dataset.theme ||
        (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = next;
      setTheme(next);
      try { localStorage.setItem('portfolio-theme', next); } catch {}
    }}><span aria-hidden="true" className="theme-light">☾</span><span aria-hidden="true" className="theme-dark">☀</span></button>;
}