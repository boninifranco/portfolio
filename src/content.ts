// Todo el texto del sitio vive acá, en español e inglés.
// Para cambiar un texto, editalo en los dos idiomas.

export type Lang = 'es' | 'en'

export const links = {
  email: 'boninidev@gmail.com',
  github: 'https://github.com/boninifranco',
  linkedin: 'https://www.linkedin.com/in/francobonini/',
  efset: 'https://cert.efset.org/yGjUww',
}

export interface Project {
  id: string
  name: string
  badge: { es: string; en: string }
  image: string
  imageAlt: { es: string; en: string }
  summary: { es: string; en: string }
  bullets: { es: string[]; en: string[] }
  tags: string[]
  link?: { href: string; label: { es: string; en: string } }
  note?: { es: string; en: string }
}

export const projects: Project[] = [
  {
    id: 'field-app',
    name: 'Field App',
    badge: { es: 'En Google Play', en: 'On Google Play' },
    image: './img/field-app.png',
    imageAlt: {
      es: 'Cuatro pantallas de Field App: campañas, puntos de medición, carga de lecturas y mapa',
      en: 'Four Field App screens: surveys, measurement points, reading entry and map',
    },
    summary: {
      es: 'App Android para geofísicos que hacen sondeos eléctricos verticales en el campo. La usa un cliente que paga suscripción.',
      en: 'Android app for geophysicists running vertical electrical sounding surveys in the field. Used by a client that pays a subscription.',
    },
    bullets: {
      es: [
        'Carga de lecturas con un flujo secuencial pensado para usar con una mano, y curvas de resistividad en escala bilogarítmica.',
        'Mapas con GPS en tiempo real, soporte offline e importación de puntos desde KML/KMZ.',
        'Informes PDF completos y exportación a CSV y PNG. Datos guardados en el dispositivo con SQLite.',
        'Suscripciones con RevenueCat y builds y secretos por entorno con EAS.',
      ],
      en: [
        'Sequential, one-handed data entry flow and resistivity curves on a bilogarithmic scale.',
        'Maps with real-time GPS, offline support and point import from KML/KMZ files.',
        'Full PDF reports plus CSV and PNG export. Data stored on the device with SQLite.',
        'Subscriptions with RevenueCat; per-environment builds and secrets with EAS.',
      ],
    },
    tags: ['React Native', 'Expo', 'TypeScript', 'SQLite', 'RevenueCat', 'Google Maps'],
    link: {
      href: 'https://play.google.com/store/apps/details?id=com.boninidev.FieldApp',
      label: { es: 'Ver en Google Play', en: 'View on Google Play' },
    },
    note: { es: 'Código privado del cliente', en: 'Private client codebase' },
  },
  {
    id: 'laura-pons',
    name: 'Laura Pons Seguros',
    badge: { es: 'Sitio en producción', en: 'Live website' },
    image: './img/laura-pons.webp',
    imageAlt: {
      es: 'Portada del sitio de Laura Pons Seguros',
      en: 'Home page of the Laura Pons Seguros website',
    },
    summary: {
      es: 'Sitio web para una asesora de seguros de Bahía Blanca, con dominio propio. Lo diseñé, lo programé y lo entregué en dos semanas.',
      en: 'Website for an insurance advisor in Bahía Blanca, on her own domain. I designed, built and delivered it in two weeks.',
    },
    bullets: {
      es: [
        'Mobile-first, en HTML, CSS y JavaScript sin frameworks, porque una landing estática no lo necesitaba.',
        'Servicios en acordeón, menú mobile animado solo con CSS y contacto directo por WhatsApp.',
        'Deploy y configuración del dominio, con instrucciones escritas para la clienta.',
      ],
      en: [
        'Mobile-first, plain HTML, CSS and JavaScript, since a static landing page did not need a framework.',
        'Accordion service list, CSS-only animated mobile menu and direct WhatsApp contact.',
        'Deployment and domain setup, with written instructions for the client.',
      ],
    },
    tags: ['HTML', 'CSS', 'JavaScript'],
    link: {
      href: 'https://lauraponsseguros.com.ar/',
      label: { es: 'Ver sitio', en: 'Visit site' },
    },
  },
  {
    id: 'origen-rural',
    name: 'Origen Rural',
    badge: { es: 'Usado en 5 eventos', en: 'Used at 5 events' },
    image: './img/origen-rural.webp',
    imageAlt: {
      es: 'Catálogo de Origen Rural con los videos de cada cabaña',
      en: 'Origen Rural catalog with a video for each ranch',
    },
    summary: {
      es: 'Catálogo interactivo con video para exposiciones ganaderas, en pantallas táctiles de 27" en 5 eventos nacionales.',
      en: 'Interactive video catalog for livestock exhibitions, running on 27" touchscreens at 5 national events.',
    },
    bullets: {
      es: [
        'App web en React con el video de cada lote integrado en el catálogo.',
        'Cuando el navegador de las pantallas dejó de reproducir los videos, encontré la causa y pasé la reproducción a la YouTube IFrame API, con los archivos en Cloudflare R2. Lo probé en el hardware real.',
        'El cliente pidió una segunda versión con un panel para cargar su propio contenido.',
      ],
      en: [
        'React web app with each lot’s video built into the catalog.',
        'When the screens’ browser stopped playing the videos, I found the cause and moved playback to the YouTube IFrame API, with files on Cloudflare R2. Tested on the real hardware.',
        'The client asked for a second version with a self-service content panel.',
      ],
    },
    tags: ['React', 'YouTube IFrame API', 'Cloudflare R2', 'GitHub Pages'],
    link: {
      href: 'https://boninifranco.github.io/Demo-Remates/',
      label: { es: 'Ver demo', en: 'View demo' },
    },
  },
]

export const otherProjects = [
  {
    name: 'Pokédex Full-Stack',
    es: 'Desafío técnico: React con una API en NestJS + MySQL, login con JWT, usuarios con roles y datos paginados.',
    en: 'Technical challenge: React with a NestJS + MySQL API, JWT login, role-based users and paginated data.',
  },
  {
    name: 'Papasud Copilot',
    es: 'Hackathon Papasud × Cursor, hecho solo: React, Vite y TypeScript con funciones serverless, la API de Groq y entrada por voz.',
    en: 'Papasud × Cursor hackathon, built solo: React, Vite and TypeScript with serverless functions, the Groq API and voice input.',
  },
  {
    name: 'TemplaBot',
    es: 'Agente de búsqueda laboral manejado por Telegram, con varios proveedores de LLM y cambio automático si uno falla.',
    en: 'Job-search agent controlled from Telegram, using several LLM providers with automatic fallback.',
  },
]

export const stack: { group: { es: string; en: string }; items: string[] }[] = [
  { group: { es: 'Frontend', en: 'Frontend' }, items: ['React', 'TypeScript', 'JavaScript', 'Next.js', 'Tailwind CSS', 'HTML', 'CSS'] },
  { group: { es: 'Mobile', en: 'Mobile' }, items: ['React Native', 'Expo', 'SQLite', 'RevenueCat'] },
  { group: { es: 'Backend', en: 'Backend' }, items: ['Node.js', 'NestJS', 'MySQL'] },
  { group: { es: 'Herramientas', en: 'Tools' }, items: ['Git', 'GitHub', 'Docker', 'Vercel', 'Figma', 'Postman', 'Claude', 'Cursor'] },
]

export const t = {
  nav: {
    projects: { es: 'proyectos', en: 'projects' },
    stack: { es: 'stack', en: 'stack' },
    about: { es: 'trayectoria', en: 'background' },
    contact: { es: 'contacto', en: 'contact' },
  },
  hero: {
    kicker: { es: '// desarrollador full-stack', en: '// full-stack developer' },
    pitch: {
      es: 'Hago apps web y mobile con React, React Native y TypeScript. Tengo productos en producción que usan, y pagan, clientes reales.',
      en: 'I build web and mobile apps with React, React Native and TypeScript. I have products in production that real clients use, and pay for.',
    },
    location: { es: 'Mar del Plata, Argentina · disponible remoto', en: 'Mar del Plata, Argentina · open to remote' },
    cta: { es: 'Ver proyectos', en: 'See projects' },
  },
  sections: {
    projects: { es: 'proyectos', en: 'projects' },
    other: { es: 'otros proyectos', en: 'other projects' },
    stack: { es: 'stack', en: 'stack' },
    about: { es: 'trayectoria', en: 'background' },
    contact: { es: 'contacto', en: 'contact' },
  },
  about: [
    {
      role: { es: 'Desarrollador full-stack freelance', en: 'Freelance full-stack developer' },
      place: { es: 'Proyectos para clientes', en: 'Client projects' },
      period: { es: '2024 – hoy', en: '2024 – present' },
      text: {
        es: 'Field App, Origen Rural y Laura Pons Seguros, de la idea al deploy y el mantenimiento.',
        en: 'Field App, Origen Rural and Laura Pons Seguros, from idea to deployment and maintenance.',
      },
    },
    {
      role: { es: 'Carrera Web Full Stack Developer', en: 'Full Stack Web Developer program' },
      place: { es: 'Cluster Tecnológico Tandil', en: 'Cluster Tecnológico Tandil' },
      period: { es: '2023 – 2024', en: '2023 – 2024' },
      text: {
        es: 'Programa de dos años: React, Node.js, NestJS, MySQL, metodologías ágiles, testing y deploy. Además, Scrum Fundamentals Certified.',
        en: 'Two-year program: React, Node.js, NestJS, MySQL, agile methods, testing and deployment. Also Scrum Fundamentals Certified.',
      },
    },
    {
      role: { es: 'Técnico administrativo', en: 'Administrative technician' },
      place: { es: 'Telecom Argentina', en: 'Telecom Argentina' },
      period: { es: '2021 – hoy', en: '2021 – present' },
      text: {
        es: 'Gestión de datos e inventario de materiales de la operación técnica regional. Antes, camarógrafo (2016 – 2021).',
        en: 'Data and materials inventory management for regional technical operations. Before that, camera operator (2016 – 2021).',
      },
    },
  ],
  contact: {
    title: { es: '¿Charlamos?', en: 'Let’s talk' },
    text: {
      es: 'Busco un puesto full-time, remoto o en Mar del Plata. Escribime y te respondo.',
      en: 'I’m looking for a full-time role, remote or in Mar del Plata. Send me a message and I’ll get back to you.',
    },
  },
  footer: { es: 'Hecho con React, TypeScript y Tailwind.', en: 'Built with React, TypeScript and Tailwind.' },
}
