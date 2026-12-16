'use client';

import { useState } from 'react';
import { employers } from '../content/career';
import type { Locale } from '../content/projects';
import { OrganizationMark } from './organization-mark';
import { qipusPath } from '../content/qipus';
import { TechTags } from './tech-tags';
import { Icon } from './icon';

const timeline=[
  {...employers[0], projects:['BCP'], tech:['Java 17','Spring Boot','Spring WebFlux','Azure Blob Storage']},
  {...employers[1], projects:['BUPLAT','PRESSTO','Quipus'], tech:['C#','.NET','TypeScript','SQL Server','Selenium']},
  {...employers[2], period:undefined,projects:['Quipuk'],tech:['React Native','NestJS','Playwright']},
];

export function CareerTimeline({locale}: {locale:Locale}) {
  const [active,setActive]=useState(0);
  const es=locale==='es';
  const job=timeline[active];
  return <div className="career-timeline" data-scroll-track data-reveal>
    <ol className="career-rail" aria-label={es?'Explorar trayectoria profesional':'Explore professional background'}>
      {timeline.map((entry,index)=><li key={entry.name} data-reveal data-selected={active===index}>
        <OrganizationMark id={entry.mark} name={entry.name}/>
        <button type="button" onClick={()=>setActive(index)} aria-pressed={index===active}>
          <strong>{entry.name}</strong>{entry.period && <small>{entry.period[locale]}</small>}
          <Icon name="arrow"/>
        </button>
      </li>)}
    </ol>
    <div className="career-detail" key={job.name}>
      <p className="eyebrow">Full Stack Developer</p><h3 aria-live="polite">{job.name}</h3>
      <p>{job.detail[locale]}</p>
      <div className="career-project-links">{job.projects.map(name=><a key={name} href={name==='Quipuk'?'/' + locale + '/projects/quipuk/':name==='Quipus'?'/'+locale+'/'+qipusPath:'#enterprise-' + name.toLowerCase()}>{name}<Icon name="arrow"/></a>)}</div>
      <TechTags items={job.tech}/>
    </div>
  </div>;
}