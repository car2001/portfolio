import { writeFile } from 'node:fs/promises';
import { headings, locales, projects } from '../content/projects.ts';

const lines = ['# Casos de estudio · Carlos Pingo', ''];
for (const locale of locales) {
  const es = locale === 'es';
  lines.push('## ' + (es ? 'Español' : 'English'), '');
  for (const project of projects) {
    lines.push('### ' + project.name, '', project.summary[locale], '',
      '#### ' + (es ? 'Tecnologías' : 'Technologies'), '', project.stack.join(' · '), '');
    project.sections.forEach((section, index) => {
      lines.push('#### ' + headings[index][locale], '', section[locale], '');
      if (index === 2 && project.flow) lines.push(project.flow.map(step => step[locale]).join(' → '), '');
      if (index === 2 && project.secondaryFlow) lines.push(project.secondaryFlow.map(step => step[locale]).join(' → '), '');
      if (index === 3 && project.screenshot) lines.push('![' + project.screenshot.alt[locale] + '](public' + project.screenshot.src + ')', '', project.screenshot.caption[locale], '');
    });
    lines.push('#### ' + (es ? 'Repositorio y demostración' : 'Repository and demo'), '',
      project.url ?? (es ? 'Enlace público pendiente de verificación.' : 'Public link pending verification.'), '');
  }

}
await writeFile(new URL('../PORTFOLIO_CONTENT.md', import.meta.url), lines.join('\n'));