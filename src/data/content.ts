// Todo el texto del sitio vive aquí, en español e inglés.
// Para agregar un proyecto, copia un objeto dentro de `projects`.

export type Lang = 'es' | 'en';

// Antepone la ruta base del sitio (por ejemplo /Portafolio-de-proyecto en GitHub Pages).
export const withBase = (path: string) => import.meta.env.BASE_URL.replace(/\/$/, '') + path;

export const contact = {
  email: 'b.pintovila2@gmail.com',
  linkedin: 'https://www.linkedin.com/in/benjamin-avila-bavilv',
  github: 'https://github.com/Bavila25',
};

const es = {
  lang: 'es',
  meta: {
    title: 'Benjamín Ávila · Ingeniero en Computación · Fullstack',
    description:
      'Portafolio de Benjamín Ávila: desarrollo fullstack, automatización y datos, con experiencia en TI y en ofertas técnicas.',
  },
  nav: { profile: 'Perfil', arcoflow: 'ARCOFLOW', projects: 'Proyectos', experience: 'Experiencia', skills: 'Habilidades', contact: 'Contacto', switchTo: 'EN', switchHref: '/en/', theme: 'Cambiar tema' },
  hero: {
    status: 'Buscando rol full-time en desarrollo, automatización y cloud',
    title: 'Convierto datos operativos en decisiones.',
    roles: ['Desarrollador Fullstack', 'Automatización y RPA', 'Cloud: AWS, Azure y Cloudflare', 'TI y ofertas técnicas'],
    intro:
      'Ingeniero en Computación e Informática, egresando en diciembre de 2026, con más de 2 años de experiencia profesional en TI, ofertas técnicas y atención a clientes. Automatizo procesos con Python y RPA, construyo APIs y dashboards, y trabajo con servicios en la nube como AWS, Microsoft Azure y Cloudflare para llevar soluciones a producción.',
    ctaPrimary: 'Ver ARCOFLOW',
    ctaSecondary: 'Contactar',
    facts: ['+2 años de experiencia', 'Automatización', 'Cloud', 'Egreso dic. 2026', 'Inglés C2'],
    card: { label: 'Proyecto destacado · ARCOFLOW', m1: 'menos tiempo de auditoría', m2: 'terminales monitoreados', chart: 'Minutos por ciclo de monitoreo', before: 'Manual', after: 'ARCOFLOW' },
  },
  profile: {
    title: 'Un perfil, dos mundos',
    lead: 'Entiendo cómo se construye la tecnología y también cómo se propone, se coordina y se vende.',
    techTitle: 'Lo técnico',
    tech: ['Python', 'FastAPI', 'React', 'ETL y datos', 'Automatización RPA', 'Cloud (AWS, Azure)', 'Arquitectura de software'],
    bizTitle: 'Coordinación y negocio',
    biz: ['Gestión de ofertas', 'Investigación de oportunidades', 'Asesoría tecnológica', 'Coordinación entre áreas', 'Scrum', 'Jira', 'Trello'],
    stories: [
      { org: 'Indra Group · Ofertas', text: 'Coordino con los equipos de Ofertas y Alianzas la creación y gestión de ofertas de servicios, investigo oportunidades y asesoro a filiales en soluciones tecnológicas.' },
      { org: 'Arcoprime · ARCOFLOW', text: 'Como único desarrollador, alineé a Gerencia TI y Soporte TI con proveedores como Samsung y Microsoft Azure para llevar el monitoreo a producción.' },
      { org: 'UNAB · NeoFarma', text: 'Equipo de 6 con Scrum++: ramas por módulo, revisión de diagramas y ajustes según las observaciones de la clienta.' },
    ],
    traitsTitle: 'Cómo trabajo',
    traits: [
      { name: 'Proactivo', text: 'Vi que la auditoría de pantallas consumía 55 minutos diarios y construí ARCOFLOW para automatizarla.' },
      { name: 'Líder', text: 'Lideré ARCOFLOW de principio a fin: requisitos, arquitectura, cinco sprints y puesta en producción.' },
      { name: 'Resiliente', text: 'Cuando la API de MagicINFO fallaba, diseñé un respaldo con bots; cuando el ETL tardaba 18 minutos, lo bajé a 7 segundos.' },
    ],
  },
  arcoflow: {
    kicker: 'Caso destacado · Memoria de título',
    title: 'ARCOFLOW: de auditorías manuales a monitoreo automático',
    context: 'Arcoprime (Empresas Copec) · abr – jul 2026 · único desarrollador fullstack',
    text: 'El equipo de Soporte TI revisaba a mano la red de pantallas digitales de las tiendas: descargaba datos de MagicINFO, los cruzaba en Excel y enviaba reportes por correo. Eran 55 minutos al día y las caídas se detectaban tarde. Diseñé y construí ARCOFLOW para automatizar todo el ciclo.',
    metrics: [
      { value: 96, prefix: '−', suffix: '%', label: 'tiempo del ciclo de monitoreo (55 min → 1 min 57 s)' },
      { value: 1545, prefix: '', suffix: '', label: 'terminales Samsung MagicINFO bajo monitoreo' },
    ],
    compareTitle: 'Antes y después, por fase',
    compareNote: 'Datos reales: promedio de 12 ejecuciones en producción, marzo 2026.',
    manual: 'Manual (Excel)',
    auto: 'ARCOFLOW',
    phases: [
      { name: 'Extracción de datos', before: 12.5, beforeLabel: '10 – 15 min', after: 1.78, afterLabel: '1 min 47 s' },
      { name: 'Cruce de MACs y limpieza (ETL)', before: 25, beforeLabel: '20 – 30 min', after: 0.12, afterLabel: '7,2 s' },
      { name: 'Deltas y alerta', before: 12.5, beforeLabel: '10 – 15 min', after: 0.05, afterLabel: '3,1 s' },
    ],
    galleryTitle: 'De la memoria de título',
    gallery: [
      { src: '/img/arcoflow-arquitectura.webp', caption: 'Arquitectura fullstack de ARCOFLOW' },
      { src: '/img/arcoflow-asis-tobe.webp', caption: 'Proceso antes (manual) y después (automatizado)' },
      { src: '/img/arcoflow-histograma.webp', caption: 'Línea base: 42 jornadas de auditoría manual, media 54,5 min' },
    ],
    pipeTitle: 'Cómo funciona',
    pipe: [
      { name: 'Extracción híbrida', text: 'API de MagicINFO con Node.js y bots Playwright de respaldo si la API falla' },
      { name: 'Motor ETL', text: 'Pandas vectorizado: de 18 min a 7 s tras la refactorización' },
      { name: 'Backend', text: 'FastAPI como daemon, autenticación propia y SQLite' },
      { name: 'Dashboard', text: 'SPA en React, Vite, Tailwind y Chart.js con estado en vivo' },
      { name: 'Alertas', text: 'Webhooks a Google Chat con equipos caídos y recuperados' },
    ],
    bullets: [
      'Arquitectura fullstack desacoplada, documentada con el modelo de vistas 4+1',
      'Uptime de la red visible en tiempo real (96,47% en una ejecución de julio 2026)',
      'Reglas de negocio que evitan falsos positivos, como tiendas en remodelación',
      'Publicado de forma segura con Cloudflare Tunnel; desarrollo ágil con Scrum en 5 sprints',
    ],
    stack: ['Python', 'Node.js', 'FastAPI', 'React', 'Vite', 'Tailwind', 'Chart.js', 'Pandas', 'Playwright', 'SQLite', 'Cloudflare Tunnel', 'Webhooks'],
  },
  projects: {
    title: 'Otros proyectos',
    lead: 'Proyectos en equipo donde apliqué desarrollo, metodologías ágiles y trabajo con clientes reales.',
    items: [
      {
        name: 'NeoFarma',
        subtitle: 'Plataforma de trazabilidad regulatoria de medicamentos',
        context: 'Ingeniería de Software II · UNAB · 2025 · cliente real del sector farmacéutico',
        text: 'Sistema web para gestionar el registro sanitario de medicamentos en Chile: productos, trámites ante el ISP, lotes, costos y reportes exportables.',
        stats: [ { value: '10', label: 'casos de uso implementados por mí' }, { value: '6', label: 'integrantes en el equipo' }, { value: '4', label: 'incrementos con Scrum++' } ],
        roleTitle: 'Mi aporte',
        role: [
          'Resoluciones ISP de aprobación o rechazo y costos de trámites',
          'Control de lotes (liberado o en cuarentena) y costos de análisis',
          'Agentes de aduana, procedencia, transporte y país de fabricación',
          'Revisión de diagramas de secuencia de los casos de uso',
        ],
        image: { src: '/img/neofarma-productos.webp', alt: 'Pantalla de gestión de productos de NeoFarma' },
        stack: ['Python', 'Flask', 'SQLAlchemy', 'SQLite', 'JavaScript', 'Git (ramas por módulo)'],
      },
    ],
  },
  experience: {
    title: 'Experiencia',
    items: [
      { period: '2026 · actualidad', role: 'Área de Ofertas', org: 'Indra Group', text: 'Elaboración de ofertas técnicas, traduciendo requerimientos de clientes en propuestas de solución TI.' },
      { period: 'ene – jun 2026', role: 'Operador TI / Desarrollador Fullstack', org: 'Arcoprime · Empresas Copec', text: 'Creé ARCOFLOW (mi memoria de título), automaticé informes e incidencias con Python y RPA, y normalicé el inventario de activos TI.' },
      { period: 'oct 2024 – abr 2025', role: 'Call center de Admisión', org: 'Universidad Andrés Bello', text: 'Atención a postulantes en temporada peak, coordinación con áreas académicas y control documental.' },
    ],
    eduTitle: 'Educación',
    edu: [
      { period: '2021 – 2026', role: 'Ingeniería en Computación e Informática', org: 'Universidad Andrés Bello · egreso dic. 2026' },
      { period: '2021', role: 'Inmersión en inglés, certificación C2', org: 'Education First · Nueva York' },
    ],
  },
  skills: {
    title: 'Habilidades',
    groups: [
      { name: 'Lenguajes', items: ['Python', 'Java', 'JavaScript', 'C/C++', 'SQL'] },
      { name: 'Backend y APIs', items: ['FastAPI', 'Flask', 'Node.js', 'SQLAlchemy', 'REST APIs', 'Arquitectura de software'] },
      { name: 'Frontend y móvil', items: ['React', 'Next.js', 'Astro', 'HTML/CSS', 'Flutter'] },
      { name: 'Datos y BI', items: ['Pandas', 'ETL', 'Power BI', 'Oracle Database', 'SQLite'] },
      { name: 'Automatización', items: ['Playwright (RPA)', 'Webhooks', 'Bots'] },
      { name: 'Cloud y herramientas', items: ['AWS', 'Microsoft Azure', 'Cloudflare Tunnel', 'Git/GitHub', 'Microsoft 365', 'Google Workspace'] },
    ],
    interests: 'Fuera del código: arquitectura de negocios y TI, transformación digital, música, deporte y lectura.',
  },
  contact: {
    title: '¿Conversamos?',
    text: 'Busco un rol full-time donde pueda construir soluciones con impacto medible.',
    email: 'Escríbeme',
    copied: 'Correo copiado',
  },
  footer: 'Diseñado y desarrollado por Benjamín Ávila con Astro.',
};

const en: typeof es = {
  lang: 'en',
  meta: {
    title: 'Benjamín Ávila · Computer Engineer · Fullstack',
    description:
      'Portfolio of Benjamín Ávila: fullstack development, automation and data, with experience in IT and technical bids.',
  },
  nav: { profile: 'Profile', arcoflow: 'ARCOFLOW', projects: 'Projects', experience: 'Experience', skills: 'Skills', contact: 'Contact', switchTo: 'ES', switchHref: '/', theme: 'Toggle theme' },
  hero: {
    status: 'Seeking a full-time role in development, automation and cloud',
    title: 'I turn operational data into decisions.',
    roles: ['Fullstack Developer', 'Automation and RPA', 'Cloud: AWS, Azure and Cloudflare', 'IT and technical bids'],
    intro:
      'Computer Engineer graduating in December 2026, with over 2 years of professional experience in IT, technical bids and client service. I automate processes with Python and RPA, build APIs and dashboards, and work with cloud services such as AWS, Microsoft Azure and Cloudflare to take solutions to production.',
    ctaPrimary: 'See ARCOFLOW',
    ctaSecondary: 'Get in touch',
    facts: ['2+ years of experience', 'Automation', 'Cloud', 'Graduating Dec 2026', 'English C2'],
    card: { label: 'Featured project · ARCOFLOW', m1: 'less audit time', m2: 'terminals monitored', chart: 'Minutes per monitoring cycle', before: 'Manual', after: 'ARCOFLOW' },
  },
  profile: {
    title: 'One profile, two worlds',
    lead: 'I understand how technology is built, and also how it is proposed, coordinated and sold.',
    techTitle: 'Technical',
    tech: ['Python', 'FastAPI', 'React', 'ETL and data', 'RPA automation', 'Cloud (AWS, Azure)', 'Software architecture'],
    bizTitle: 'Coordination and business',
    biz: ['Bid management', 'Opportunity research', 'Technology advisory', 'Cross-team coordination', 'Scrum', 'Jira', 'Trello'],
    stories: [
      { org: 'Indra Group · Bids', text: 'I work with the Bids and Alliances teams to create and manage service offers, research opportunities and advise subsidiaries on technology solutions.' },
      { org: 'Arcoprime · ARCOFLOW', text: 'As the sole developer, I aligned IT management and IT Support with vendors such as Samsung and Microsoft Azure to take monitoring to production.' },
      { org: 'UNAB · NeoFarma', text: 'A team of 6 using Scrum++: module branches, diagram reviews and changes based on the client\'s feedback.' },
    ],
    traitsTitle: 'How I work',
    traits: [
      { name: 'Proactive', text: 'I saw that screen audits took 55 minutes a day and built ARCOFLOW to automate them.' },
      { name: 'Leader', text: 'I led ARCOFLOW end to end: requirements, architecture, five sprints and go-live.' },
      { name: 'Resilient', text: 'When the MagicINFO API failed, I designed a bot fallback; when the ETL took 18 minutes, I got it down to 7 seconds.' },
    ],
  },
  arcoflow: {
    kicker: 'Featured case · Capstone thesis',
    title: 'ARCOFLOW: from manual audits to automated monitoring',
    context: 'Arcoprime (Empresas Copec) · Apr – Jul 2026 · sole fullstack developer',
    text: 'The IT Support team checked the stores\' digital screen network by hand: downloading MagicINFO data, cross-checking it in Excel and emailing reports. It took 55 minutes a day and outages were spotted late. I designed and built ARCOFLOW to automate the whole cycle.',
    metrics: [
      { value: 96, prefix: '−', suffix: '%', label: 'monitoring cycle time (55 min → 1 min 57 s)' },
      { value: 1545, prefix: '', suffix: '', label: 'Samsung MagicINFO terminals monitored' },
    ],
    compareTitle: 'Before and after, by phase',
    compareNote: 'Real data: average of 12 production runs, March 2026.',
    manual: 'Manual (Excel)',
    auto: 'ARCOFLOW',
    phases: [
      { name: 'Data extraction', before: 12.5, beforeLabel: '10 – 15 min', after: 1.78, afterLabel: '1 min 47 s' },
      { name: 'MAC matching and cleaning (ETL)', before: 25, beforeLabel: '20 – 30 min', after: 0.12, afterLabel: '7.2 s' },
      { name: 'Deltas and alert', before: 12.5, beforeLabel: '10 – 15 min', after: 0.05, afterLabel: '3.1 s' },
    ],
    galleryTitle: 'From the thesis',
    gallery: [
      { src: '/img/arcoflow-arquitectura.webp', caption: 'ARCOFLOW fullstack architecture' },
      { src: '/img/arcoflow-asis-tobe.webp', caption: 'Process before (manual) and after (automated)' },
      { src: '/img/arcoflow-histograma.webp', caption: 'Baseline: 42 days of manual audits, mean 54.5 min' },
    ],
    pipeTitle: 'How it works',
    pipe: [
      { name: 'Hybrid extraction', text: 'MagicINFO API via Node.js, with Playwright bots as fallback when the API fails' },
      { name: 'ETL engine', text: 'Vectorized Pandas: from 18 min down to 7 s after refactoring' },
      { name: 'Backend', text: 'FastAPI daemon with its own authentication and SQLite' },
      { name: 'Dashboard', text: 'React, Vite, Tailwind and Chart.js SPA with live status' },
      { name: 'Alerts', text: 'Google Chat webhooks listing devices that went down or recovered' },
    ],
    bullets: [
      'Decoupled fullstack architecture, documented with the 4+1 view model',
      'Network uptime visible in real time (96.47% in a July 2026 run)',
      'Business rules that prevent false positives, such as stores under renovation',
      'Securely published via Cloudflare Tunnel; built with Scrum over 5 sprints',
    ],
    stack: ['Python', 'Node.js', 'FastAPI', 'React', 'Vite', 'Tailwind', 'Chart.js', 'Pandas', 'Playwright', 'SQLite', 'Cloudflare Tunnel', 'Webhooks'],
  },
  projects: {
    title: 'More projects',
    lead: 'Team projects where I applied development, agile methods and work with real clients.',
    items: [
      {
        name: 'NeoFarma',
        subtitle: 'Regulatory traceability platform for pharmaceuticals',
        context: 'Software Engineering II · UNAB · 2025 · real pharmaceutical-sector client',
        text: 'Web system to manage drug registration in Chile: products, filings with the ISP regulator, batches, costs and exportable reports.',
        stats: [ { value: '10', label: 'use cases I implemented' }, { value: '6', label: 'team members' }, { value: '4', label: 'Scrum++ increments' } ],
        roleTitle: 'My contribution',
        role: [
          'ISP approval or rejection resolutions and filing costs',
          'Batch control (released or quarantined) and analysis costs',
          'Customs agents, origin, transport and country of manufacture',
          'Review of the use-case sequence diagrams',
        ],
        image: { src: '/img/neofarma-productos.webp', alt: 'NeoFarma product management screen' },
        stack: ['Python', 'Flask', 'SQLAlchemy', 'SQLite', 'JavaScript', 'Git (module branches)'],
      },
    ],
  },
  experience: {
    title: 'Experience',
    items: [
      { period: '2026 · present', role: 'Bids & Proposals', org: 'Indra Group', text: 'Preparing technical offers, turning client requirements into IT solution proposals.' },
      { period: 'Jan – Jun 2026', role: 'IT Operator / Fullstack Developer', org: 'Arcoprime · Empresas Copec', text: 'Built ARCOFLOW (my capstone thesis), automated reporting and incident handling with Python and RPA, and normalized the IT asset inventory.' },
      { period: 'Oct 2024 – Apr 2025', role: 'Admissions Call Center', org: 'Universidad Andrés Bello', text: 'Supported applicants during peak season, coordinated with academic departments and handled document control.' },
    ],
    eduTitle: 'Education',
    edu: [
      { period: '2021 – 2026', role: 'Computer Engineering', org: 'Universidad Andrés Bello · graduating Dec 2026' },
      { period: '2021', role: 'English immersion, C2 certification', org: 'Education First · New York' },
    ],
  },
  skills: {
    title: 'Skills',
    groups: [
      { name: 'Languages', items: ['Python', 'Java', 'JavaScript', 'C/C++', 'SQL'] },
      { name: 'Backend & APIs', items: ['FastAPI', 'Flask', 'Node.js', 'SQLAlchemy', 'REST APIs', 'Software architecture'] },
      { name: 'Frontend & mobile', items: ['React', 'Next.js', 'Astro', 'HTML/CSS', 'Flutter'] },
      { name: 'Data & BI', items: ['Pandas', 'ETL', 'Power BI', 'Oracle Database', 'SQLite'] },
      { name: 'Automation', items: ['Playwright (RPA)', 'Webhooks', 'Bots'] },
      { name: 'Cloud & tools', items: ['AWS', 'Microsoft Azure', 'Cloudflare Tunnel', 'Git/GitHub', 'Microsoft 365', 'Google Workspace'] },
    ],
    interests: 'Away from code: business and IT architecture, digital transformation, music, sports and reading.',
  },
  contact: {
    title: "Let's talk",
    text: "I'm looking for a full-time role where I can build solutions with measurable impact.",
    email: 'Email me',
    copied: 'Email copied',
  },
  footer: 'Designed and built by Benjamín Ávila with Astro.',
};

export const content = { es, en };
