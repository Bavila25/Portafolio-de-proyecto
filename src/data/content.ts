// Todo el texto del sitio vive aquí, en español e inglés.
// Para agregar un proyecto, copia un objeto dentro de `projects`.

export type Lang = 'es' | 'en';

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
  nav: { profile: 'Perfil', arcoflow: 'ARCOFLOW', experience: 'Experiencia', skills: 'Habilidades', contact: 'Contacto', switchTo: 'EN', switchHref: '/en/', theme: 'Cambiar tema' },
  hero: {
    status: 'Disponible para trabajo full-time',
    title: 'Convierto datos operativos en decisiones.',
    roles: ['Ingeniero en Computación', 'Desarrollador Fullstack', 'TI y ofertas técnicas'],
    intro:
      'Combino desarrollo de software con visión de negocio: construyo automatización, APIs y dashboards que ahorran horas de trabajo, y sé traducir necesidades de clientes en propuestas técnicas.',
    ctaPrimary: 'Ver ARCOFLOW',
    ctaSecondary: 'Contactar',
    facts: ['Santiago, Chile', 'Inglés C2', 'Egreso dic. 2026'],
    card: { label: 'Proyecto destacado · ARCOFLOW', m1: 'menos tiempo de auditoría', m2: 'terminales monitoreados', chart: 'Tiempo de auditoría, ilustrativo' },
  },
  profile: {
    title: 'Un perfil, dos mundos',
    lead: 'Entiendo cómo se construye la tecnología y también cómo se vende y se propone.',
    cards: [
      { tag: 'TI y desarrollo', title: 'Construyo la solución', text: 'Plataformas de monitoreo, integraciones REST, bots de automatización (RPA) y dashboards en Power BI, desde la arquitectura hasta la puesta en marcha.' },
      { tag: 'Ofertas técnicas', title: 'Propongo la solución', text: 'En el área de ofertas de Indra Group transformo requerimientos de clientes en propuestas de solución TI claras y competitivas.' },
    ],
  },
  arcoflow: {
    kicker: 'Caso destacado',
    title: 'ARCOFLOW: de auditorías manuales a monitoreo en tiempo real',
    context: 'Arcoprime (Empresas Copec) · 2026',
    text: 'Diseñé y lideré de principio a fin una plataforma para monitorear la red de señalética digital de Copec, que antes se revisaba manualmente.',
    metrics: [
      { value: 1545, prefix: '', suffix: '', label: 'terminales Samsung MagicINFO monitoreados' },
      { value: 96, prefix: '−', suffix: '%', label: 'tiempo de auditoría operativa' },
    ],
    bullets: [
      'Integraciones REST y extracción de datos con Python y bots RPA',
      'Dashboards en Power BI para pasar a un soporte preventivo',
      'Modelos predictivos e IA para anticipar fallas críticas',
      'Normalización del inventario de activos TI para reportes a gerencia',
    ],
    stack: ['Python', 'REST APIs', 'Playwright RPA', 'Power BI', 'Webhooks', 'IA predictiva'],
  },
  experience: {
    title: 'Experiencia',
    items: [
      { period: '2026 · actualidad', role: 'Área de Ofertas', org: 'Indra Group', text: 'Elaboración de ofertas técnicas, traduciendo requerimientos de clientes en propuestas de solución TI.' },
      { period: 'ene – jun 2026', role: 'Operador TI / Desarrollador Fullstack', org: 'Arcoprime · Empresas Copec', text: 'Creé ARCOFLOW, automaticé informes e incidencias con Python y RPA, y normalicé el inventario de activos TI.' },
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
      { name: 'Backend y APIs', items: ['FastAPI', 'Node.js', 'REST APIs', 'Arquitectura de software'] },
      { name: 'Frontend y móvil', items: ['React', 'Next.js', 'Astro', 'HTML/CSS', 'Flutter'] },
      { name: 'Datos y BI', items: ['Pandas', 'ETL', 'Power BI', 'Oracle Database', 'SQLite'] },
      { name: 'Automatización', items: ['Playwright (RPA)', 'Webhooks', 'Bots'] },
      { name: 'Cloud y herramientas', items: ['AWS', 'Cloudflare', 'Git/GitHub', 'Microsoft 365', 'Google Workspace'] },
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
  nav: { profile: 'Profile', arcoflow: 'ARCOFLOW', experience: 'Experience', skills: 'Skills', contact: 'Contact', switchTo: 'ES', switchHref: '/', theme: 'Toggle theme' },
  hero: {
    status: 'Open to full-time roles',
    title: 'I turn operational data into decisions.',
    roles: ['Computer Engineer', 'Fullstack Developer', 'IT and technical bids'],
    intro:
      'I combine software development with business sense: I build automation, APIs and dashboards that save hours of work, and I know how to turn client needs into technical proposals.',
    ctaPrimary: 'See ARCOFLOW',
    ctaSecondary: 'Get in touch',
    facts: ['Santiago, Chile', 'English C2', 'Graduating Dec 2026'],
    card: { label: 'Featured project · ARCOFLOW', m1: 'less audit time', m2: 'terminals monitored', chart: 'Audit time, illustrative' },
  },
  profile: {
    title: 'One profile, two worlds',
    lead: 'I understand how technology is built, and also how it is proposed and sold.',
    cards: [
      { tag: 'IT and development', title: 'I build the solution', text: 'Monitoring platforms, REST integrations, automation bots (RPA) and Power BI dashboards, from architecture to go-live.' },
      { tag: 'Technical bids', title: 'I propose the solution', text: 'In the bids area at Indra Group I turn client requirements into clear, competitive IT solution proposals.' },
    ],
  },
  arcoflow: {
    kicker: 'Featured case',
    title: 'ARCOFLOW: from manual audits to real-time monitoring',
    context: 'Arcoprime (Empresas Copec) · 2026',
    text: "I designed and led, end to end, a platform to monitor Copec's digital signage network, which used to be checked by hand.",
    metrics: [
      { value: 1545, prefix: '', suffix: '', label: 'Samsung MagicINFO terminals monitored' },
      { value: 96, prefix: '−', suffix: '%', label: 'operational audit time' },
    ],
    bullets: [
      'REST integrations and data extraction with Python and RPA bots',
      'Power BI dashboards enabling preventive support',
      'Predictive models and AI to anticipate critical failures',
      'IT asset inventory normalization for executive reporting',
    ],
    stack: ['Python', 'REST APIs', 'Playwright RPA', 'Power BI', 'Webhooks', 'Predictive AI'],
  },
  experience: {
    title: 'Experience',
    items: [
      { period: '2026 · present', role: 'Bids & Proposals', org: 'Indra Group', text: 'Preparing technical offers, turning client requirements into IT solution proposals.' },
      { period: 'Jan – Jun 2026', role: 'IT Operator / Fullstack Developer', org: 'Arcoprime · Empresas Copec', text: 'Built ARCOFLOW, automated reporting and incident handling with Python and RPA, and normalized the IT asset inventory.' },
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
      { name: 'Backend & APIs', items: ['FastAPI', 'Node.js', 'REST APIs', 'Software architecture'] },
      { name: 'Frontend & mobile', items: ['React', 'Next.js', 'Astro', 'HTML/CSS', 'Flutter'] },
      { name: 'Data & BI', items: ['Pandas', 'ETL', 'Power BI', 'Oracle Database', 'SQLite'] },
      { name: 'Automation', items: ['Playwright (RPA)', 'Webhooks', 'Bots'] },
      { name: 'Cloud & tools', items: ['AWS', 'Cloudflare', 'Git/GitHub', 'Microsoft 365', 'Google Workspace'] },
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
