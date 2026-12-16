'use client';
import { useState } from 'react';

export function Flow({steps,label,nextLabel,endLabel,descriptions}: {steps:string[];label:string;nextLabel:string;endLabel:string;descriptions?:string[]}) {
  const [active,setActive] = useState(0);
  return <figure className="flow interactive-flow flow-live" data-motion-scope>
    <figcaption className="eyebrow">{label}</figcaption>
    <ol>{steps.map((step,index) => <li key={step} data-reached={index<=active}>
      <button type="button" aria-pressed={index === active} onClick={() => setActive(index)}><span aria-hidden="true">{String(index+1).padStart(2,'0')}</span>{step}</button>
    </li>)}</ol>
    <div className="flow-readout" aria-live="polite">
      <p><strong>{steps[active]}</strong> <span aria-hidden="true">→</span> {steps[active + 1] ? nextLabel + ' ' + steps[active + 1] : endLabel}</p>
      {descriptions?.[active] && <p className="flow-role" key={active}>{descriptions[active]}</p>}
    </div>
  </figure>;
}