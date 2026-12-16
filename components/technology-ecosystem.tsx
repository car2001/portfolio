'use client';

import { useState } from 'react';
import type {Locale} from '../content/projects';
import { ecosystem, levels, technologyLabels } from '../content/ecosystem';
import { technologyIcons } from '../content/technology-icons';
import { ecosystemIcons } from '../content/ecosystem-icons';

type Filter='all' | keyof typeof levels;
export function TechnologyEcosystem({locale}: {locale:Locale}) {
  const es=locale==='es';
  const [filter,setFilter]=useState<Filter>('all');
  const filters:Filter[]=['all','work','projects','knowledge'];
  const groups=ecosystem.map(group=>({...group,items:group.items.filter(([,level])=>filter==='all'||filter===level)})).filter(group=>group.items.length);
  return <section className="technology-ecosystem" aria-labelledby="ecosystem-title">
    <p className="eyebrow">{es?'Herramientas y sistemas':'Tools and systems'}</p>
    <h3 id="ecosystem-title">{es?'Mi ecosistema tecnológico.':'My technology ecosystem.'}</h3>
    <div className="ecosystem-filter" role="group" aria-label={es?'Filtrar tecnologías por uso':'Filter technologies by use'}>
      {filters.map(value=><button type="button" key={value} className="tool" data-level={value} aria-pressed={filter===value} onClick={()=>setFilter(value)}>
        <i aria-hidden="true"/>{value==='all'?(es?'Todo':'All'):levels[value][locale]}
      </button>)}
    </div>
    <div className="ecosystem-grid" key={filter}>
      {groups.map(group=><article className={'ecosystem-group ecosystem-' + group.id} key={group.id}>
        <h4>{group.name[locale]}</h4>
        <ul>{group.items.map(([name,level])=>{
          const asset=ecosystemIcons[name];
          const path=asset?.path ?? technologyIcons[name];
          const translated=technologyLabels[name as keyof typeof technologyLabels]?.[locale] ?? name;
          return <li key={name} data-level={level} title={levels[level][locale]}>
            {asset?.src ? <img src={asset.src} width={20} height={20} alt=""/> : path && <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill={asset?.color??'currentColor'}><path d={path}/></svg>}
            <span>{translated}<span className="sr-only"> · {levels[level][locale]}</span></span><i aria-hidden="true"/>
          </li>;
        })}</ul>
      </article>)}
    </div>
    <p className="sr-only" role="status">{es ? 'Categorías visibles: ' : 'Categories shown: '}{groups.length}</p>
  </section>;
}