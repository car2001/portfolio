import { pair as p } from './projects';

export const careerFacts = {
  start: p('Desde noviembre de 2022','Since November 2022'),
  specialization: p('Java, .NET y arquitectura de software','Java, .NET and software architecture'),
  education: p('Ingeniero de Sistemas · Titulado en 2024','Systems Engineer · Professional degree, 2024'),
  university: 'Universidad Nacional de Trujillo',
  languages: p('Español nativo · Inglés B1','Native Spanish · English B1'),
  learning: 'GitHub Foundation · GitHub Copilot',
  impact: { value: '≈80%', label: p('Menos tiempo de facturación en PRESSTO','Less time spent on invoicing at PRESSTO') },
};

export const employers = [
  {name:'NTT DATA',mark:'ntt-data',period:p('Abr. 2025 – Sep. 2026','Apr 2025 – Sep 2026'), detail:p('Microservicios e integración de procesos crediticios para BCP.','Microservices and integration for BCP credit-product workflows.')},
  {name:'WEDOX',mark:'wedox',period:p('Nov. 2022 – Mar. 2025','Nov 2022 – Mar 2025'), detail:p('Plataforma low-code BUPLAT y proyectos de facturación y tributación.','BUPLAT low-code platform and invoicing and tax projects.')},
  {name:'Quipuk',mark:'quipuk',period:p('Periodo sin especificar en el CV','Period unspecified in résumé'),detail:p('Núcleo de formularios, importación y cálculo del módulo de declaraciones.','Forms, import and calculation for the tax-filing module.')},
];

export const enterpriseProjects = [
  {
    key:'bcp',name:'BCP',owner:'NTT DATA',period:employers[0].period,
    category:p('Cliente · Servicios financieros','Client · Financial services'),
    title:p('Tribu Productos Crediticios','Credit Products Tribe'),
    summary:p('Participé en la migración de funcionalidades de CAPS a Salesforce para procesos de desembolsos, pagos y cartas fianza.','I contributed to migrating functionality from CAPS to Salesforce for disbursements, payments and letters of guarantee.'),
    highlight:p('Integración entre tribus','Integration across tribes'),
    details:[
      p('Desarrollé y mantuve microservicios reactivos con Java 17, Spring Boot y WebFlux. Desarrollé y consumí APIs REST e integré servicios de distintas tribus y sistemas corporativos.','I developed and maintained reactive microservices with Java 17, Spring Boot and WebFlux. I built and consumed REST APIs and integrated services across tribes and enterprise systems.'),
      p('Trabajé con Azure SQL Database y Azure Blob Storage para datos y documentos. Apliqué SOLID y Clean Code y participé en revisiones, CI/CD y seguimiento de incidencias con Kibana.','I worked with Azure SQL Database and Azure Blob Storage for data and documents, applied SOLID and Clean Code, and participated in reviews, CI/CD and issue tracking with Kibana.'),
    ],
    flow:[p('Procesos crediticios','Credit workflows'),p('APIs y microservicios','APIs and microservices'),p('Integración y datos','Integration and data')],
    stack:['Java 17','Spring Boot','Spring WebFlux','Azure SQL Database','Azure Blob Storage','REST','Maven','Git','GitHub','Kibana'],
  },
  {
    key:'pressto',name:'PRESSTO',owner:'WEDOX',period:p('Ene. 2023 – Dic. 2024','Jan 2023 – Dec 2024'),
    category:p('Cliente · Facturación electrónica','Client · Electronic invoicing'),
    title:p('Facturación electrónica multisucursal','Multi-branch electronic invoicing'),
    summary:p('Diseñé y desarrollé una plataforma .NET para centralizar y automatizar la facturación electrónica de una cadena de lavanderías en México.','I designed and built a .NET platform to centralize and automate electronic invoicing for a laundry chain in Mexico.'),
    highlight:p('Automatización de la emisión','Automated invoice issuance'),
    details:[
      p('Desarrollé servicios backend en capas, con inyección de dependencias, DTOs y autenticación y autorización mediante JWT.','I built layered backend services using dependency injection, DTOs and JWT authentication and authorization.'),
      p('Integré servicios SOAP para emitir y validar comprobantes. La automatización contribuyó a reducir aproximadamente un 80% el tiempo de facturación, con menos errores operativos, según el CV.','I integrated SOAP services for issuing and validating invoices. Automation helped reduce invoicing time by approximately 80%, with fewer operational errors, according to my résumé.'),
    ],
    flow:[p('Datos de sucursales','Branch data'),p('Servicios .NET','Services in .NET'),p('Emisión y validación SOAP','SOAP issuance and validation')],
    stack:['C#','.NET','ASP.NET Core','REST','SOAP','JWT','Git'],
  },
  {
    key:'buplat',name:'BUPLAT',owner:'WEDOX',period:employers[1].period,
    category:p('Producto de WEDOX · Low-code','WEDOX product · Low-code'),
    title:p('Componentes configurables y liderazgo técnico','Configurable components and technical leadership'),
    summary:p('Lideré técnicamente el desarrollo y mantenimiento de la plataforma, coordinando actividades, revisando implementaciones y apoyando a nuevos integrantes.','I led the platform’s development and maintenance, coordinating work, reviewing implementations and supporting new team members.'),
    highlight:p('Liderazgo técnico','Technical leadership'),
    details:[
      p('Construí componentes reutilizables y configurables para mejorar la flexibilidad de los módulos. Implementé funcionalidades frontend y backend, servicios y APIs.','I built reusable, configurable components to make modules more flexible, and implemented frontend and backend features, services and APIs.'),
      p('Analicé requerimientos, refactoricé y optimicé funcionalidades y mantuve consultas y scripts de SQL Server. Apoyé la capacitación y la adopción de prácticas de desarrollo.','I analyzed requirements, refactored and optimized features, and maintained SQL Server queries and scripts. I supported onboarding and adoption of development practices.'),
    ],
    flow:[p('Configuración','Configuration'),p('Componentes reutilizables','Reusable components'),p('Servicios y SQL','Services and SQL')],
    stack:['C#','.NET Framework','JavaScript','TypeScript','SQL Server','React','Next.js','Node.js','OpenUI5','jQuery','REST'],
  },
  {
    key:'quipus',name:'Quipus',owner:'WEDOX',period:p('Nov. 2024 – Mar. 2025','Nov 2024 – Mar 2025'),
    category:p('Proyecto WEDOX · Tributación','WEDOX project · Tax technology'),
    title:p('Plataforma tributaria multiplataforma','Cross-platform tax platform'),
    summary:p('Desarrollé una aplicación web y móvil con React Native y Expo. Integré formularios dinámicos con APIs de .NET Core 8 y procesos de extracción tributaria.','I built a web and mobile application with React Native and Expo, connecting dynamic forms to .NET Core 8 APIs and tax-data extraction workflows.'),
    highlight:p('Indicadores de cumplimiento tributario','Tax compliance indicators'),
    details:[
      p('Implementé componentes reutilizables y formularios dinámicos con TypeScript. Participé en el desarrollo y mantenimiento de servicios backend para procesar información tributaria.','I implemented reusable components and dynamic forms with TypeScript and contributed to backend services that processed tax data.'),
      p('Automaticé la extracción de información de SUNAT con Selenium y procesé los datos para generar indicadores de cumplimiento tributario.','I automated tax-data extraction from SUNAT with Selenium and processed it into tax compliance indicators.'),
    ],
    flow:[p('Web y móvil','Web and mobile'),p('API en .NET Core 8','API on .NET Core 8'),p('Selenium y datos SUNAT','Selenium and SUNAT data')],
    stack:['C#','.NET Core 8','React Native','Expo','TypeScript','JavaScript','Selenium','REST','Git'],
  },
];
