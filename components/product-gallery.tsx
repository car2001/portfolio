'use client';

import { useRef, useState } from 'react';
import type { Locale } from '../content/projects';
import { type Slide } from '../content/showcase';
import { Icon } from './icon';

export function ProductGallery({ slides, locale }: {slides: Slide[]; locale: Locale}) {
  const [index,setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const es = locale === 'es';
  const slide = slides[index];
  const move = (offset: number) => setIndex(current => (current + offset + slides.length) % slides.length);
  const controls = () => slides.length > 1 && <div className="gallery-controls">
    <button type="button" className="tool" aria-label={es?'Imagen anterior':'Previous image'} onClick={() => move(-1)}>←</button>
    <span aria-live="polite">{index + 1} / {slides.length} <span className="sr-only">{slide.title[locale]}</span></span>
    <button type="button" className="tool" aria-label={es?'Imagen siguiente':'Next image'} onClick={() => move(1)}>→</button>
  </div>;
  const render = () => <img key={slide.src} src={slide.src} alt={slide.title[locale]} width={slide.width} height={slide.height} loading="lazy" decoding="async"/>;
  return <figure className="product-gallery">
    <button type="button" ref={trigger} className="gallery-image" aria-label={(es?'Ampliar imagen: ':'Enlarge image: ') + slide.title[locale]} onClick={() => dialog.current?.showModal()}>{render()}<span aria-hidden="true"><Icon name="external"/></span></button>
    <figcaption><div><strong>{slide.title[locale]}</strong><p>{slide.caption[locale]}</p></div>{controls()}</figcaption>
    {slides.length > 1 && <div className="gallery-index architecture-picker" role="group" aria-label={es?'Elegir captura':'Select a screenshot'}>
      {slides.map((item,i) => <button key={item.src} type="button" aria-pressed={i === index} onClick={() => setIndex(i)}>{item.title[locale]}</button>)}
    </div>}
    <dialog ref={dialog} className="lightbox" aria-label={es?'Galería ampliada':'Expanded gallery'} onClose={() => trigger.current?.focus()} onKeyDown={event => {
      if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {event.preventDefault();move(event.key === 'ArrowRight' ? 1 : -1);}
    }}>
      <div className="lightbox-bar"><strong>{slide.title[locale]}</strong><button type="button" className="button" onClick={() => dialog.current?.close()}>{es?'Cerrar':'Close'}</button></div>
      {render()}{controls()}
    </dialog>
  </figure>;
}

export function ImageCompare({ original, result, locale }: {original: Slide; result: Slide; locale: Locale}) {
  const [value,setValue] = useState(55);
  const es = locale === 'es';
  return <figure className="compare">
    <div className="compare-stage">
      <img src={original.src} alt={original.title[locale]} width={original.width} height={original.height} loading="lazy"/>
      <img src={result.src} alt={result.title[locale]} width={result.width} height={result.height} loading="lazy" style={{clipPath:'inset(0 ' + (100-value) + '% 0 0)'}}/>
      <span className="compare-line" style={{left:value + '%'}} aria-hidden="true"/>
    </div>
    <figcaption><label>{es?'Revelar anotación':'Reveal annotation'} <input type="range" min="0" max="100" value={value} onChange={event => setValue(Number(event.target.value))}/></label><p>{es?'La misma hoja antes y después de la inferencia guardada.':'The same leaf before and after the recorded inference.'}</p></figcaption>
  </figure>;
}