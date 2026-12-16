import { pair } from './projects';
export const name = 'Carlos Alberto Pingo Aguilar';
export const links = {
  github: 'https://github.com/car2001',
  linkedin: 'https://www.linkedin.com/in/carlosalbertopingoaguilar',
};
export const experience = [
  { role: pair('Desarrollador backend','Backend Developer'), dates: pair('Abr. 2025 · Actualidad según CV','Apr 2025 · Present as listed on résumé'), summary: pair('Desarrollo de APIs e integraciones y participación en flujos de integración y despliegue continuo.','API and integration development and participation in continuous integration and delivery workflows.') },
  { role: pair('Desarrollador de aplicaciones','Application Developer'), dates: pair('Ene. 2023 · Mar. 2025','Jan 2023 · Mar 2025'), summary: pair('Desarrollo de aplicaciones e integraciones con Java, .NET y tecnologías web.','Application and integration development with Java, .NET and web technologies.') },
];
export const skills = [
  {title: 'Backend', items: 'Java · Spring Boot · .NET · Node.js · APIs REST'},
  {title: pair('Interfaces','Interfaces'), items: 'React · Next.js · React Native · TypeScript'},
  {title: pair('Datos y entrega','Data and delivery'), items: 'PostgreSQL · Supabase · Redis · Docker · GitHub Actions'},
  {title: pair('Automatización y pruebas','Automation and testing'), items: 'Playwright · Jest · CI/CD'},
];
