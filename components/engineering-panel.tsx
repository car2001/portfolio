'use client';

import {useState} from 'react';
import { Icon } from './icon';
import { pair, type Locale } from '../content/projects';

const disciplines = [
  {icon:'code',name:pair('Backend','Backend'),detail:pair('APIs, seguridad e integraciones','APIs, security and integrations'), connection:pair('Expone contratos y aplica reglas de acceso a los datos.','Exposes contracts and enforces data access rules.'), tools:['Java','Spring Boot','REST','GraphQL']},
  {icon:'layers',name:pair('Arquitectura','Architecture'),detail:pair('Servicios, datos y límites de responsabilidad','Services, data and boundaries'),connection:pair('Organiza servicios y datos para que sus responsabilidades puedan evolucionar por separado.','Organizes services and data so their responsibilities can evolve independently.'),tools:['PostgreSQL','Supabase','SOLID']},
  {icon:'command',name:pair('Automatización','Automation'),detail:pair('Procesos, pruebas y entrega continua','Workflows, testing and continuous delivery'),connection:pair('Automatiza integraciones y comprueba que los cambios preserven el comportamiento esperado.','Automates integrations and checks that changes preserve expected behavior.'),tools:['Playwright','Selenium','CI/CD']},
];

export function EngineeringPanel({locale}: {locale: Locale}) {
  const label=locale === 'es' ? 'Enfoque de ingeniería' : 'Engineering focus';
  const [selected,setSelected]=useState(0);
  const current=disciplines[selected];
  return <aside className="engineering architecture-preview engineering-live" aria-label={label}>
    <div className="engineering-bar"><span className="terminal-dots" aria-hidden="true"><i/><i/><i/></span><span>{label}</span><Icon name="code"/></div>
    <div className="discipline-panel">
      <ol>{disciplines.map((item,index) => <li key={item.name.en} data-current={index===selected}>
        <button type="button" aria-pressed={index===selected} onClick={()=>setSelected(index)}>
          <span className="engineering-icon"><Icon name={item.icon}/></span>
          <span><strong>{item.name[locale]}</strong><small>{item.detail[locale]}</small></span>
          <Icon name="arrow"/>
        </button>
      </li>)}</ol>
      <div className="discipline-detail" aria-live="polite"><p key={current.name.en}>{current.connection[locale]}</p><ul className="tags">{current.tools.map(tool=><li key={tool}>{tool}</li>)}</ul></div>
    </div>
  </aside>;
}