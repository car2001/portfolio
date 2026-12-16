import { pair as p } from './projects';
export const levels = {
  work: p('Trabajo profesional','Professional work'),
  projects: p('Proyectos propios','Independent projects'),
  knowledge: p('Conocimientos','Reported knowledge'),
};
type Level = keyof typeof levels;
type Technology = readonly [string,Level];
const list=(...items: Technology[]) => items;

export const ecosystem = [
  {id:'backend',name:p('Backend','Backend'),items:list(['Java','work'],['Spring Boot','work'],['Spring WebFlux','work'],['C#','work'],['.NET','work'],['ASP.NET Core','work'],['NestJS','work'])},
  {id:'frontend',name:p('Frontend y mobile','Frontend and mobile'),items:list(['React','work'],['Next.js','work'],['TypeScript','work'],['JavaScript','work'],['React Native','work'],['Expo','work'],['OpenUI5','work'])},
  {id:'data',name:p('Datos','Data'),items:list(['SQL Server','work'],['PostgreSQL','projects'],['MongoDB','knowledge'],['MySQL','knowledge'],['Redis','projects'])},
  {id:'cloud',name:p('Cloud e infraestructura','Cloud and infrastructure'),items:list(['Azure','work'],['AWS','knowledge'],['Docker','projects'],['Supabase','projects'],['GitHub','work'],['CI/CD','work'])},
  {id:'quality',name:p('Automatización y calidad','Automation and quality'),items:list(['Playwright','work'],['Selenium','work'],['JUnit','projects'],['Mockito','projects'],['Jest','projects'],['JMeter','knowledge'])},
  {id:'architecture',name:p('Arquitectura','Architecture'),items:list(['Microservicios','work'],['SOLID','work'],['Arquitectura hexagonal','knowledge'],['Arquitectura en capas','work'],['REST','work'],['GraphQL','projects'])},
  {id:'ai',name:p('Inteligencia artificial','Artificial intelligence'),items:list(['Python','projects'],['GitHub Copilot','work'],['IA generativa','work'],['Visión por computadora','projects'],['OpenCV','projects'],['PyTorch','projects'])},
];

export const technologyLabels = {
  Microservicios:p('Microservicios','Microservices'),
  'Arquitectura hexagonal':p('Arquitectura hexagonal','Hexagonal architecture'),
  'Arquitectura en capas':p('Arquitectura en capas','Layered architecture'),
  'IA generativa':p('IA generativa','Generative AI'),
  'Visión por computadora':p('Visión por computadora','Computer vision'),
} as const;
