'use client';

import { useSyncExternalStore } from 'react';
import type { Locale } from '../content/projects';

const setting = 'portfolio-pause-ambient';
const update = 'portfolio-motion-change';
const get = () => document.documentElement.dataset.ambientPaused === 'true';

function subscribe(listener: () => void) {
  function onStorage(event: StorageEvent) {
    if (event.key !== setting && event.key !== null) return;
    delete document.documentElement.dataset.ambientPaused;
    if (event.newValue === 'true') document.documentElement.dataset.ambientPaused = 'true';
    listener();
  }
  window.addEventListener(update,listener);
  window.addEventListener('storage',onStorage);
  return () => {
    window.removeEventListener(update,listener);
    window.removeEventListener('storage',onStorage);
  };
}

export function MotionPreferences({locale}: {locale:Locale}) {
  const paused=useSyncExternalStore(subscribe,get,()=>false);
  const es=locale==='es';

  function setPaused(value: boolean) {
    if (value) document.documentElement.dataset.ambientPaused='true';
    else delete document.documentElement.dataset.ambientPaused;
    try {localStorage.setItem(setting,String(value));} catch {}
    window.dispatchEvent(new Event(update));
  }

  return <details className="motion-preferences">
    <summary>{es?'Accesibilidad':'Accessibility'}</summary>
    <div>
      <label className="motion-choice"><input type="checkbox" checked={paused} onChange={event=>setPaused(event.target.checked)}/>{es?'Pausar movimiento ambiental':'Pause ambient motion'}</label>
      <p className="motion-system">{es?'El sistema solicita movimiento reducido.':'Your system requests reduced motion.'}</p>
    </div>
  </details>;
}