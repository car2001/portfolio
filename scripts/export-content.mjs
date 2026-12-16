import { writeFile } from 'node:fs/promises';
import { locales, projects } from '../content/projects.ts';
import { narratives } from '../content/engineering.ts';

const lines = ['# Proyectos · Carlos Pingo',''];
for (const locale of locales) {
  const es = locale === 'es';
  lines.push('## ' + (es ? 'Español' : 'English'),'');
  for (const project of projects) {
    const current = narratives[project.slug];
    lines.push('### ' + project.name,'',project.summary[locale],'',project.stack.join(' · '),'');
    if (!current) {
      lines.push(...project.sections.flatMap(section => [section[locale],'']));
      continue;
    }
    const blocks = [
      [es ? 'El desafío' : 'The challenge', current.challenge[locale]],
      [es ? 'Cómo lo construí' : 'How I built it', current.built[locale]],
    ];
    for (const [label,text] of blocks) lines.push('#### ' + label,'',text,'');
    lines.push('#### ' + (es ? 'Arquitectura del sistema' : 'System architecture'),'');
    for (const flow of current.flows) lines.push('**' + flow.label[locale] + '**','',flow.steps.map(step => step[locale]).join(' → '),'');
    lines.push('#### ' + (es ? 'Decisiones clave' : 'Key decisions'),'');
    for (const decision of current.decisions) lines.push(
      '##### ' + decision.title[locale],'',
      '- **' + (es ? 'Alternativas y restricciones' : 'Alternatives and constraints') + '** · ' + decision.options[locale],
      '- **' + (es ? 'Decisión e implementación' : 'Decision and implementation') + '** · ' + decision.choice[locale],
      '- **' + (es ? 'Beneficios y trade-offs' : 'Benefits and trade-offs') + '** · ' + decision.trade[locale],
      '',
    );
    lines.push('#### ' + (es ? 'Calidad y evolución' : 'Quality and evolution'),'',current.validation[locale],'',current.evolution[locale],'');
    if (project.url) lines.push(project.url,'');
  }
}
await writeFile(new URL('../PORTFOLIO_CONTENT.md',import.meta.url),lines.join('\n'));
