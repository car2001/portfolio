'use client';

import {useState} from 'react';
import type {Locale} from '../content/projects';
import type {narratives} from '../content/engineering';
import {Icon} from './icon';

type Decisions = (typeof narratives)[string]['decisions'];
export function EngineeringDecisions({decisions,locale}: {decisions: Decisions; locale: Locale}) {
  const [selected,setSelected] = useState(0);
  const current=decisions[selected];
  const es=locale === 'es';
  const sections=[
    {label:es?'Alternativas y restricciones':'Alternatives and constraints',text:current.options[locale],icon:'layers'},
    {label:es?'Decisión e implementación':'Decision and implementation',text:current.choice[locale],icon:'code'},
    {label:es?'Beneficios y trade-offs':'Benefits and trade-offs',text:current.trade[locale],icon:'command'},
  ];
  return <div className="decision-workbench">
    <div className="decision-picker" role="group" aria-label={es?'Explorar decisiones':'Explore decisions'}>
      {decisions.map((decision,i)=><button key={decision.title.en} type="button" aria-pressed={i===selected} onClick={()=>setSelected(i)}>
        <span aria-hidden="true">{String(i+1).padStart(2,'0')}</span>{decision.title[locale]}<Icon name="arrow"/>
      </button>)}
    </div>
    <div key={selected} className="decision-content">
      <h3 aria-live="polite">{current.title[locale]}</h3>
      <dl>{sections.map(section => <div key={section.label}>
        <dt><Icon name={section.icon}/>{section.label}</dt><dd>{section.text}</dd>
      </div>)}</dl>
    </div>
  </div>;
}

export function TenantBoundary({locale}: {locale: Locale}) {
  const es=locale === 'es';
  return <figure className="tenant-boundary">
    <figcaption className="eyebrow">{es?'Instancia PostgreSQL compartida':'Shared PostgreSQL instance'}</figcaption>
    <div className="tenant-rows">
      {['A','B'].map(tenant => <div key={tenant}>
        <span>{es?'Operador':'Operator'} {tenant}</span><span aria-hidden="true">→</span>
        <span>RLS · {es?'membresía':'membership'} {tenant}</span><span aria-hidden="true">→</span>
        <strong>{es?'Restaurante':'Restaurant'} {tenant}</strong>
      </div>)}
    </div>
    <p>{es?'Las dos rutas comparten infraestructura. Las políticas limitan cada sesión a los restaurantes y operaciones autorizados.':'Both paths share infrastructure. Policies limit each session to authorized restaurants and operations.'}</p>
  </figure>;
}