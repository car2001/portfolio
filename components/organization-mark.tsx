import { brandMarks } from '../content/employer-marks';

export function OrganizationMark({id,name}: {id:string;name:string}) {
  const mark = brandMarks[id];
  return mark ? <a className={mark.dark?'org-mark org-mark-dark':'org-mark'} href={mark.href} aria-label={name}><img src={mark.src} alt="" width={mark.width} height={mark.height} loading="lazy"/></a> : <span className="org-mark org-text">{name}</span>;
}