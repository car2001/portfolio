'use client';
import { useEffect, useRef } from 'react';

const clamp = (value: number) => Math.min(1, Math.max(0, value));

export function PageMotion({ progress = false }: {progress?: boolean}) {
  const meter = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const main = document.getElementById('main');
    if (!main) return;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    const pointer = matchMedia('(hover: hover) and (pointer: fine)');
    const hero = main.querySelector<HTMLElement>('.hero');
    const tracks = [...main.querySelectorAll<HTMLElement>('[data-scroll-track]')];
    const sections = [...main.querySelectorAll<HTMLElement>('section[id], div#projects')];
    const nav = [...document.querySelectorAll<HTMLAnchorElement>('.nav nav a')];
    const targets = new Map(nav.flatMap(link => {
      const url = new URL(link.href);
      return url.pathname === location.pathname && url.hash ? [[url.hash.slice(1),link] as const] : [];
    }));
    let frame = 0;
    let geometryDirty = true;
    let activeSection = '';
    let heroVisible = false;
    let surface: HTMLElement | undefined;
    let point: {x:number;y:number} | undefined;
    let bounds: DOMRect | undefined;

    const reveal = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.setAttribute('data-revealed','');
      reveal.unobserve(entry.target);
    }),{rootMargin:'0px 0px -6% 0px',threshold:.04});
    main.querySelectorAll('[data-reveal]').forEach(node => reveal.observe(node));
    const inView = new IntersectionObserver(entries => entries.forEach(entry => {
      entry.target.toggleAttribute('data-in-view',entry.isIntersecting);
      if (entry.target === hero) heroVisible = entry.isIntersecting;
      update();
    }));
    if (hero) inView.observe(hero);
    main.querySelectorAll('[data-motion-scope]').forEach(node => inView.observe(node));

    function update(geometry = true) {
      geometryDirty ||= geometry;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        if (geometryDirty) {
          geometryDirty = false;
          const height = innerHeight;
          if (progress) {
            const max = document.documentElement.scrollHeight - height;
            meter.current?.style.setProperty('--read-progress',String(max > 0 ? clamp(scrollY / max) : 0));
          }
          let nearest = '';
          let prior = -Infinity;
          for (const section of sections) {
            if (!targets.has(section.id)) continue;
            const top = section.getBoundingClientRect().top;
            if (top <= height * .45 && top > prior) {nearest=section.id;prior=top;}
          }
          if (nearest !== activeSection) {
            targets.get(activeSection)?.removeAttribute('aria-current');
            targets.get(nearest)?.setAttribute('aria-current','location');
            activeSection=nearest;
          }
          if (!reduce.matches) {
            tracks.forEach(track => {
              const rect=track.getBoundingClientRect();
              if (rect.bottom > -100 && rect.top < height + 100) track.style.setProperty('--track-progress',String(clamp((height*.75-rect.top)/Math.max(1,rect.height))));
            });
            if (heroVisible && hero && pointer.matches) hero.style.setProperty('--hero-parallax',Math.min(42,scrollY*.1)+'px');
          }
        }
        if (!reduce.matches && surface && point && bounds) {
          const x=clamp((point.x-bounds.left)/Math.max(1,bounds.width));
          const y=clamp((point.y-bounds.top)/Math.max(1,bounds.height));
          surface.style.setProperty('--pointer-x',x*bounds.width+'px');
          surface.style.setProperty('--pointer-y',y*bounds.height+'px');
          surface.style.setProperty('--tilt-x',(0.5-y)*6+'deg');
          surface.style.setProperty('--tilt-y',(x-0.5)*7+'deg');
        }
      });
    }

    function resetPointer() {
      surface?.removeAttribute('data-pointing');
      surface=undefined;point=undefined;bounds=undefined;
    }

    function move(event: PointerEvent) {
      if (reduce.matches || !pointer.matches || event.pointerType !== 'mouse') return;
      const next=(event.target as Element).closest<HTMLElement>('[data-spotlight]');
      if (next !== surface) {
        resetPointer();
        if (!next) return;
        surface=next;
        bounds=next.getBoundingClientRect();
        next.setAttribute('data-pointing','');
      }
      point={x:event.clientX,y:event.clientY};
      update(false);
    }

    function onScroll() {if(surface) bounds=surface.getBoundingClientRect();update();}
    function onPreference() {resetPointer();hero?.style.removeProperty('--hero-parallax');update();}
    update();
    addEventListener('scroll',onScroll,{passive:true});
    addEventListener('resize',onScroll);
    main.addEventListener('pointermove',move,{passive:true});
    main.addEventListener('pointerleave',resetPointer);
    reduce.addEventListener('change',onPreference);
    pointer.addEventListener('change',onPreference);
    return () => {
      reveal.disconnect();inView.disconnect();
      cancelAnimationFrame(frame);
      removeEventListener('scroll',onScroll);
      removeEventListener('resize',onScroll);
      main.removeEventListener('pointermove',move);
      main.removeEventListener('pointerleave',resetPointer);
      reduce.removeEventListener('change',onPreference);
      pointer.removeEventListener('change',onPreference);
      targets.get(activeSection)?.removeAttribute('aria-current');
      resetPointer();
    };
  },[progress]);
  return progress ? <div className="reading-progress" ref={meter} aria-hidden="true"/> : null;
}