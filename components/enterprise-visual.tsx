import type { Locale } from '../content/projects';
import { careerFacts, type enterpriseProjects } from '../content/career';
import { Icon } from './icon';

type Entry=(typeof enterpriseProjects)[number];
export function EnterpriseVisual({project,locale}: {project:Entry;locale:Locale}) {
  const es=locale==='es';
  if (project.key==='pressto') return <figure className="enterprise-stage impact-stage" data-reveal data-motion-scope>
    <figcaption className="pressto-impact"><strong>{careerFacts.impact.value}</strong><span>{careerFacts.impact.label[locale]}<small>{es?'Resultado consignado en el CV':'Outcome reported in my résumé'}</small></span></figcaption>
    <div className="impact-bars" role="img" aria-label={es?'Tiempo relativo de facturación. El proceso posterior ocupa aproximadamente una quinta parte del esfuerzo anterior.':'Relative invoicing time. The later process takes approximately one fifth of the earlier effort.'}>
      <div><span>{es?'Antes':'Before'}</span><i/></div><div><span>{es?'Después':'After'}</span><i/></div>
    </div>
  </figure>;
  const icons=project.key==='bcp'?['command','layers','code']:project.key==='buplat'?['layers','code','command']:['code','layers','command'];
  return <figure className={'enterprise-stage concept-stage concept-' + project.key} data-motion-scope data-reveal>
    <figcaption className="eyebrow">{es?'Diagrama conceptual':'Conceptual diagram'}</figcaption>
    <ol>{project.flow.map((step,index)=><li key={step.en}>
      <Icon name={icons[index]}/><span>{step[locale]}</span>
    </li>)}</ol>
  </figure>;
}