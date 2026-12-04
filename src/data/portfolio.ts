export type Locale = 'es' | 'en';

export interface LocalizedText {
  es: string;
  en: string;
}

export interface ExperienceProject {
  id: string;
  title: LocalizedText;
  duration: LocalizedText;
  period: LocalizedText;
  isCurrent?: boolean;
  summary: LocalizedText;
  highlights: {
    es: string[];
    en: string[];
  };
  technologies: string[];
}

export interface PriorExperience {
  id: string;
  company: string;
  role: LocalizedText;
  period: LocalizedText;
  type: LocalizedText;
  summary: LocalizedText;
  highlights: {
    es: string[];
    en: string[];
  };
  technologies: string[];
}

export interface SkillItem {
  name: string;
  origin: 'professional' | 'learning';
}

export interface SkillCategory {
  id: string;
  title: LocalizedText;
  icon: string;
  skills: SkillItem[];
}

export interface PersonalProject {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  technologies: string[];
  filterGroup: 'frontend' | 'backend' | 'testing';
  githubUrl?: string;
  liveUrl?: string;
  image?: string;
  imageAlt: LocalizedText;
  previewKind: 'moneyflow' | 'weather' | 'booking' | 'image';
  featured?: boolean;
}

export interface EducationItem {
  id: string;
  degree: LocalizedText;
  institution: string;
  period: string;
  level: LocalizedText;
}

export function withBase(assetPath: string): string {
  const env = (import.meta as ImportMeta & { env?: { BASE_URL?: string } }).env;
  const rawBase = env?.BASE_URL ?? '/';
  const cleanBase = rawBase === '/' ? '' : rawBase.replace(/\/$/, '');
  const cleanPath = assetPath.startsWith('/') ? assetPath : `/${assetPath}`;
  return `${cleanBase}${cleanPath}` || '/';
}

export const SITE_CONFIG = {
  name: 'Jorge Cabrera Rodríguez',
  shortName: 'Jorge Cabrera',
  monogram: 'JC',
  email: 'jorgecabrerarodriguez12@gmail.com',
  phoneDisplay: '+34 646 166 269',
  whatsappUrl: 'https://wa.me/34646166269',
  linkedinUrl: 'https://www.linkedin.com/in/jorge-cabrera-rodriguez-1b89b6306/',
  githubUrl: 'https://github.com/J0rg304',
  cvPath: '/Curriculum-Jorge-Cabrera-Rodriguez.pdf',
  location: {
    es: 'Madrid, España',
    en: 'Madrid, Spain',
  },
  languages: {
    es: 'Español (nativo) · Inglés (B2)',
    en: 'Spanish (native) · English (B2)',
  },
} as const;

export const UI_COPY = {
  meta: {
    title: {
      es: 'Jorge Cabrera Rodríguez | Frontend Developer — Minsait (BBVA)',
      en: 'Jorge Cabrera Rodríguez | Frontend Developer — Minsait (BBVA)',
    },
    description: {
      es: 'Portfolio profesional de Jorge Cabrera Rodríguez, Frontend Developer en Minsait (Grupo Indra) para BBVA. Experiencia en JavaScript, Web Components, LitElement, Ember.js, Cells, migraciones y testing E2E.',
      en: 'Professional portfolio of Jorge Cabrera Rodríguez, Frontend Developer at Minsait (Indra Group) for BBVA. Experience in JavaScript, Web Components, LitElement, Ember.js, Cells, migrations, and E2E testing.',
    },
  },
  nav: {
    experience: { es: 'Experiencia', en: 'Experience' },
    about: { es: 'Sobre mí', en: 'About' },
    projects: { es: 'Proyectos', en: 'Projects' },
    skills: { es: 'Habilidades', en: 'Skills' },
    education: { es: 'Formación', en: 'Education' },
    contact: { es: 'Contacto', en: 'Contact' },
    skipToContent: { es: 'Saltar al contenido principal', en: 'Skip to main content' },
    toggleTheme: { es: 'Cambiar tema claro/oscuro', en: 'Toggle light/dark theme' },
    toggleLang: { es: 'Switch to English', en: 'Cambiar a Español' },
    openMenu: { es: 'Abrir menú de navegación', en: 'Open navigation menu' },
  },
  hero: {
    badge: {
      es: 'Frontend Developer · Minsait (Cliente BBVA)',
      en: 'Frontend Developer · Minsait (Client: BBVA)',
    },
    role: {
      es: 'Frontend Developer especializado en Web Components y arquitectura bancaria',
      en: 'Frontend Developer focused on Web Components & banking architecture',
    },
    lead: {
      es: 'Más de un año desarrollando soluciones Frontend en Minsait (Grupo Indra) para BBVA: desde canales móviles internacionales en Italia y Alemania hasta plataformas de pagos, migraciones tecnológicas y resolución de vulnerabilidades.',
      en: 'Over a year building Frontend solutions at Minsait (Indra Group) for BBVA: spanning international mobile channels in Italy and Germany, payment ecosystems, technical migrations, and vulnerability remediation.',
    },
    ctaExperience: { es: 'Ver trayectoria', en: 'Explore experience' },
    ctaContact: { es: 'Contactar', en: 'Get in touch' },
    ctaCvDownload: { es: 'Descargar CV', en: 'Download CV' },
    ctaCvPreview: { es: 'Vista previa CV', en: 'Preview CV' },
    copyEmail: { es: 'Copiar email', en: 'Copy email' },
    copiedEmail: { es: 'Email copiado', en: 'Email copied' },
    quickFacts: [
      {
        label: { es: 'Experiencia actual', en: 'Current experience' },
        value: { es: '1 año y 2 meses en Minsait · BBVA', en: '1 year, 2 months at Minsait · BBVA' },
      },
      {
        label: { es: 'Foco técnico', en: 'Core stack' },
        value: { es: 'JS · Web Components · Cells · Testing', en: 'JS · Web Components · Cells · Testing' },
      },
      {
        label: { es: 'Idiomas', en: 'Languages' },
        value: { es: 'Español · Inglés B2', en: 'Spanish · English B2' },
      },
    ],
  },
  experience: {
    eyebrow: { es: 'Trayectoria profesional', en: 'Professional Experience' },
    title: { es: 'Experiencia en entornos empresariales', en: 'Enterprise Engineering Experience' },
    subtitle: {
      es: 'Tres proyectos consecutivos dentro de Minsait (Grupo Indra) para el cliente BBVA, ordenados del más reciente al más antiguo.',
      en: 'Three consecutive engagements within Minsait (Indra Group) for BBVA, ordered from most recent to earliest.',
    },
    companyTitle: 'Minsait (Grupo Indra)',
    clientBadge: { es: 'Cliente: BBVA', en: 'Client: BBVA' },
    sectorBadge: { es: 'Sector: Banca y Tecnología', en: 'Sector: Banking & Technology' },
    totalDuration: { es: '1 año y 2 meses · En activo', en: '1 year, 2 months · Active' },
    roleTitle: 'Frontend Developer',
    currentTag: { es: 'Proyecto actual', en: 'Current project' },
    filterAll: { es: 'Todos (3)', en: 'All (3)' },
    priorToggleShow: {
      es: 'Ver prácticas profesionales previas (2024 – 2025)',
      en: 'View prior professional internships (2024 – 2025)',
    },
    priorToggleHide: {
      es: 'Ocultar prácticas profesionales previas',
      en: 'Hide prior professional internships',
    },
    priorLabel: { es: 'Etapa formativa previa (CV)', en: 'Earlier Internship Experience' },
  },
  about: {
    eyebrow: { es: 'Perfil profesional', en: 'Profile' },
    title: { es: 'Sobre mí', en: 'About Me' },
    paragraphs: {
      es: [
        'Soy desarrollador Frontend con más de un año de experiencia profesional en Minsait (Grupo Indra), participando en distintos proyectos tecnológicos para BBVA dentro del sector bancario.',
        'Durante esta trayectoria he trabajado en equipos internacionales orientados a Italia y Alemania, en proyectos del ámbito de pagos y en la modernización de componentes web, utilizando tecnologías como JavaScript, Ember.js, LitElement y el ecosistema Cells.',
        'Actualmente centro mi trabajo en la resolución de vulnerabilidades, la migración técnica de componentes (de Cells 4 a Cells 5 y de ACIS 7 a ACIS 9) y la calidad del software mediante testing unitario y End-to-End.',
        'Me interesa especialmente la arquitectura Frontend, el desarrollo web robusto, la inteligencia artificial aplicada a la programación y el aprendizaje continuo de herramientas que mejoren la mantenibilidad del código.',
      ],
      en: [
        'I am a Frontend Developer with over a year of professional experience at Minsait (Indra Group), contributing to multiple technology initiatives for BBVA in the banking sector.',
        'My path spans international teams serving Italy and Germany, payment systems, and web component modernization, working with JavaScript, Ember.js, LitElement, and the Cells ecosystem.',
        'I am currently focused on security vulnerability remediation, technical migrations (Cells 4 to Cells 5 and ACIS 7 to ACIS 9), and software quality through unit and End-to-End testing.',
        'I am particularly interested in Frontend architecture, maintainable web engineering, AI applied to software development, and continuous learning.',
      ],
    },
    pillars: [
      {
        title: { es: 'Banca & Entorno Internacional', en: 'Banking & International Teams' },
        desc: {
          es: 'Experiencia directa en flujos de producción para BBVA, incluyendo colaboración con equipos orientados a Italia y Alemania.',
          en: 'Hands-on production experience for BBVA, including international collaboration for Italy and Germany markets.',
        },
      },
      {
        title: { es: 'Modernización & Seguridad', en: 'Modernization & Security' },
        desc: {
          es: 'Resolución de vulnerabilidades y migraciones entre versiones de plataforma (Cells 4→5, ACIS 7→9) asegurando compatibilidad.',
          en: 'Vulnerability remediation and platform migrations (Cells 4→5, ACIS 7→9) preserving component reliability.',
        },
      },
      {
        title: { es: 'Calidad & Testing', en: 'Quality & Testing' },
        desc: {
          es: 'Validación mediante pruebas unitarias y End-to-End para entregar cambios seguros en arquitecturas modulares.',
          en: 'Unit and End-to-End testing practices to ship safe changes across modular architectures.',
        },
      },
    ],
  },
  projects: {
    eyebrow: { es: 'Proyectos personales', en: 'Personal Projects' },
    title: { es: 'Código y proyectos propios', en: 'Selected Personal Work' },
    subtitle: {
      es: 'Proyectos personales y académicos que complementan mi experiencia profesional en banca, explorando TypeScript, testing E2E, React y Java.',
      en: 'Personal and academic builds complementing my banking work, exploring TypeScript, E2E testing, React, and Java.',
    },
    filters: [
      { id: 'all', label: { es: 'Todos', en: 'All' } },
      { id: 'frontend', label: { es: 'Frontend & TypeScript', en: 'Frontend & TypeScript' } },
      { id: 'testing', label: { es: 'Testing E2E', en: 'E2E Testing' } },
      { id: 'backend', label: { es: 'Java & Spring Boot', en: 'Java & Spring Boot' } },
    ],
    viewGithub: { es: 'Código en GitHub', en: 'View on GitHub' },
    viewLive: { es: 'Ver demo', en: 'Live demo' },
  },
  skills: {
    eyebrow: { es: 'Stack tecnológico', en: 'Technical Skills' },
    title: { es: 'Habilidades técnicas', en: 'Technical Stack' },
    subtitle: {
      es: 'Organizadas por áreas de ingeniería, diferenciando la experiencia profesional en producción de las tecnologías trabajadas en formación y proyectos propios.',
      en: 'Structured by engineering discipline, distinguishing production experience from technologies practiced in training and personal projects.',
    },
    filters: [
      { id: 'all', label: { es: 'Todas', en: 'All' } },
      { id: 'professional', label: { es: 'Uso profesional', en: 'Professional use' } },
      { id: 'learning', label: { es: 'Formación y proyectos', en: 'Training & personal' } },
    ],
    legendPro: { es: 'Uso profesional', en: 'Professional use' },
    legendLearning: { es: 'Formación / Proyectos', en: 'Training / Personal' },
  },
  education: {
    eyebrow: { es: 'Base académica', en: 'Education' },
    title: { es: 'Formación técnica', en: 'Technical Education' },
    subtitle: {
      es: 'Doble titulación de Grado Superior en desarrollo (DAM y DAW) precedida por formación en sistemas y redes.',
      en: 'Dual Higher Vocational Degrees in Application Development (DAM & DAW) following Systems & Networking.',
    },
  },
  contact: {
    eyebrow: { es: 'Contacto directo', en: 'Contact' },
    title: { es: 'Hablemos sobre oportunidades Frontend', en: "Let's connect" },
    subtitle: {
      es: 'Disponible para conversar sobre desarrollo Frontend, arquitectura de componentes web y proyectos tecnológicos.',
      en: 'Open to discussing Frontend engineering, Web Components architecture, and technical opportunities.',
    },
    formName: { es: 'Tu nombre', en: 'Your name' },
    formEmail: { es: 'Tu correo', en: 'Your email' },
    formSubject: { es: 'Asunto', en: 'Subject' },
    formMessage: { es: 'Mensaje', en: 'Message' },
    formSubmit: { es: 'Preparar correo', en: 'Compose email' },
    formNote: {
      es: 'Al enviar se abrirá tu cliente de correo con el mensaje preparado (sin rastreo ni almacenamiento externo).',
      en: 'Submitting opens your default mail client with a pre-filled message (no third-party tracking).',
    },
    formSuccess: {
      es: 'Mensaje listo en tu cliente de correo. También puedes copiar mi email directamente.',
      en: 'Message prepared for your mail client. You can also copy my email directly.',
    },
    formError: {
      es: 'Por favor, completa todos los campos con un correo válido.',
      en: 'Please complete all fields with a valid email address.',
    },
  },
  cvModal: {
    title: { es: 'Currículum Vitae (PDF)', en: 'Curriculum Vitae (PDF)' },
    note: {
      es: 'Documento PDF base del repositorio. La experiencia actual en Minsait (BBVA) está actualizada directamente en este portfolio.',
      en: 'Base PDF document from the repository. Current Minsait (BBVA) experience is fully updated on this portfolio.',
    },
    close: { es: 'Cerrar vista previa', en: 'Close preview' },
    download: { es: 'Descargar PDF', en: 'Download PDF' },
  },
  footer: {
    builtWith: {
      es: 'Desarrollado con Astro, TypeScript y CSS modular sin dependencias pesadas.',
      en: 'Built with Astro, TypeScript, and modular CSS with zero heavy runtime dependencies.',
    },
  },
} as const;

export const MINSAIT_PROJECTS: ExperienceProject[] = [
  {
    id: 'security-vulnerabilities',
    title: {
      es: 'Security & Vulnerabilities',
      en: 'Security & Vulnerabilities',
    },
    duration: {
      es: '2 meses — Actualidad',
      en: '2 months — Present',
    },
    period: {
      es: 'Etapa actual',
      en: 'Current stage',
    },
    isCurrent: true,
    summary: {
      es: 'Proyecto centrado en la resolución de vulnerabilidades y modernización tecnológica de componentes Frontend dentro de la arquitectura web de BBVA.',
      en: 'Engagement focused on vulnerability remediation and technological modernization of Frontend components within BBVA’s web architecture.',
    },
    highlights: {
      es: [
        'Resolución de vulnerabilidades en componentes Frontend.',
        'Migración de componentes de Cells 4 a Cells 5.',
        'Migración tecnológica de ACIS 7 a ACIS 9.',
        'Actualización, adaptación y modernización de componentes web existentes.',
        'Desarrollo y mantenimiento de testing unitario y testing End-to-End (E2E).',
      ],
      en: [
        'Vulnerability remediation across Frontend components.',
        'Component migration from Cells 4 to Cells 5.',
        'Technical migration from ACIS 7 to ACIS 9.',
        'Update, adaptation, and modernization of existing web components.',
        'Unit testing and End-to-End (E2E) testing coverage.',
      ],
    },
    technologies: ['JavaScript', 'Cells 4', 'Cells 5', 'ACIS 7', 'ACIS 9', 'Unit Testing', 'E2E Testing'],
  },
  {
    id: 'payments',
    title: {
      es: 'Payments',
      en: 'Payments',
    },
    duration: {
      es: '5 meses',
      en: '5 months',
    },
    period: {
      es: 'Etapa previa',
      en: 'Previous stage',
    },
    summary: {
      es: 'Participación en el proyecto de pagos de BBVA, desarrollando soluciones Frontend sobre el ecosistema tecnológico Cells y la arquitectura corporativa del cliente.',
      en: 'Contributed to BBVA’s payments initiative, building Frontend features on the Cells technological ecosystem and corporate architecture.',
    },
    highlights: {
      es: [
        'Desarrollo Frontend utilizando el ecosistema Cells.',
        'Construcción y mantenimiento de componentes web reutilizables.',
        'Trabajo continuo dentro de un entorno tecnológico bancario.',
        'Adaptación a las herramientas, flujos y arquitectura Frontend del cliente.',
      ],
      en: [
        'Frontend development using the Cells ecosystem.',
        'Building and maintaining reusable Web Components.',
        'Day-to-day engineering inside a banking technology environment.',
        'Adaptation to client tooling, standards, and Frontend architecture.',
      ],
    },
    technologies: ['JavaScript', 'Cells', 'Web Components'],
  },
  {
    id: 'mobile-channel-it-de',
    title: {
      es: 'Mobile Channel | Italia y Alemania',
      en: 'Mobile Channel | Italy & Germany',
    },
    duration: {
      es: '6 meses',
      en: '6 months',
    },
    period: {
      es: 'Inicio en Minsait',
      en: 'Initial stage',
    },
    summary: {
      es: 'Participación en el proyecto Mobile Channel de BBVA formando parte del equipo orientado a los mercados de Italia y Alemania.',
      en: 'Contributed to BBVA’s Mobile Channel project within the engineering team serving the Italian and German markets.',
    },
    highlights: {
      es: [
        'Desarrollo Frontend con Ember.js.',
        'Creación y evolución de componentes web con LitElement.',
        'Implementación con JavaScript y estándar Web Components.',
        'Testing de aplicaciones y componentes Frontend.',
        'Colaboración en un entorno de desarrollo internacional.',
      ],
      en: [
        'Frontend development with Ember.js.',
        'Web component engineering using LitElement.',
        'JavaScript and standard Web Components development.',
        'Application and component-level testing.',
        'Collaboration in an international engineering environment.',
      ],
    },
    technologies: ['JavaScript', 'Ember.js', 'LitElement', 'Web Components', 'Testing'],
  },
];

export const PRIOR_EXPERIENCE: PriorExperience[] = [
  {
    id: 'editorial-sm',
    company: 'Editorial SM',
    role: {
      es: 'Prácticas profesionales — Desarrollo Web',
      en: 'Internship — Web Developer',
    },
    period: {
      es: 'Marzo 2025 — Junio 2025',
      en: 'March 2025 — June 2025',
    },
    type: {
      es: 'Prácticas DAM',
      en: 'DAM Internship',
    },
    summary: {
      es: 'Creación, mantenimiento y mejora de sitios web y aplicaciones internas, junto con gestión de bases de datos y desarrollo de APIs.',
      en: 'Built, maintained, and improved internal web applications, alongside SQL Server database administration and API integration.',
    },
    highlights: {
      es: [
        'Desarrollo y mantenimiento web con C#, .NET, Visual Studio y JavaScript.',
        'Administración, diseño de tablas y optimización de consultas en SQL Server.',
        'Desarrollo de APIs para integrar sistemas y automatizar procesos.',
      ],
      en: [
        'Web development and maintenance using C#, .NET, Visual Studio, and JavaScript.',
        'SQL Server table design, querying, and data optimization.',
        'API development for system integration and process automation.',
      ],
    },
    technologies: ['C#', '.NET', 'JavaScript', 'SQL Server', 'Visual Studio'],
  },
  {
    id: 'caser',
    company: 'Caser — Grupo Helvetia',
    role: {
      es: 'Prácticas profesionales — Desarrollo y Mantenimiento Web',
      en: 'Internship — Web Development & Maintenance',
    },
    period: {
      es: 'Marzo 2024 — Junio 2024',
      en: 'March 2024 — June 2024',
    },
    type: {
      es: 'Prácticas DAW',
      en: 'DAW Internship',
    },
    summary: {
      es: 'Creación, actualización y corrección de páginas web, implementando interactividad en el lado cliente y colaborando en el diseño de interfaces.',
      en: 'Created, updated, and debugged web pages, implementing client-side interactivity and collaborating on functional UI design.',
    },
    highlights: {
      es: [
        'Desarrollo y mantenimiento de páginas web en Visual Studio.',
        'Mejora de interactividad y experiencia de usuario con JavaScript y jQuery.',
        'Colaboración en el diseño de interfaces web funcionales.',
      ],
      en: [
        'Web page development and maintenance in Visual Studio.',
        'Client-side interactivity with JavaScript and jQuery.',
        'Collaboration on clean, functional web interfaces.',
      ],
    },
    technologies: ['JavaScript', 'jQuery', 'HTML5', 'CSS3', 'Visual Studio'],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'frontend-dev',
    title: { es: 'Frontend Development', en: 'Frontend Development' },
    icon: 'layout',
    skills: [
      { name: 'HTML5', origin: 'professional' },
      { name: 'CSS3', origin: 'professional' },
      { name: 'Responsive Design', origin: 'professional' },
      { name: 'Accesibilidad Web (WCAG)', origin: 'learning' },
    ],
  },
  {
    id: 'languages',
    title: { es: 'Lenguajes de programación', en: 'Programming Languages' },
    icon: 'code',
    skills: [
      { name: 'JavaScript', origin: 'professional' },
      { name: 'TypeScript', origin: 'learning' },
      { name: 'Java', origin: 'learning' },
      { name: 'C#', origin: 'professional' },
      { name: 'PL/SQL', origin: 'learning' },
    ],
  },
  {
    id: 'frameworks',
    title: { es: 'Frameworks y librerías', en: 'Frameworks & Libraries' },
    icon: 'layers',
    skills: [
      { name: 'Cells (v4 / v5)', origin: 'professional' },
      { name: 'Ember.js', origin: 'professional' },
      { name: 'jQuery', origin: 'professional' },
      { name: '.NET', origin: 'professional' },
      { name: 'React', origin: 'learning' },
      { name: 'Astro', origin: 'learning' },
      { name: 'Spring Boot', origin: 'learning' },
    ],
  },
  {
    id: 'web-components',
    title: { es: 'Web Components', en: 'Web Components' },
    icon: 'component',
    skills: [
      { name: 'LitElement', origin: 'professional' },
      { name: 'Web Components', origin: 'professional' },
      { name: 'ACIS 7 / ACIS 9', origin: 'professional' },
    ],
  },
  {
    id: 'testing',
    title: { es: 'Testing y calidad del software', en: 'Testing & Software Quality' },
    icon: 'shield',
    skills: [
      { name: 'Unit Testing', origin: 'professional' },
      { name: 'End-to-End (E2E) Testing', origin: 'professional' },
      { name: 'Testing de componentes', origin: 'professional' },
      { name: 'Playwright', origin: 'learning' },
      { name: 'Vitest', origin: 'learning' },
    ],
  },
  {
    id: 'tooling',
    title: { es: 'Herramientas de desarrollo', en: 'Development Tooling' },
    icon: 'wrench',
    skills: [
      { name: 'Visual Studio Code', origin: 'professional' },
      { name: 'Visual Studio', origin: 'professional' },
      { name: 'SQL Server', origin: 'professional' },
      { name: 'Node.js', origin: 'learning' },
      { name: 'Docker', origin: 'learning' },
      { name: 'Postman', origin: 'learning' },
      { name: 'IntelliJ IDEA', origin: 'learning' },
      { name: 'Eclipse', origin: 'learning' },
      { name: 'Android Studio', origin: 'learning' },
      { name: 'MySQL', origin: 'learning' },
      { name: 'SQLite', origin: 'learning' },
    ],
  },
  {
    id: 'vcs',
    title: { es: 'Control de versiones', en: 'Version Control' },
    icon: 'git',
    skills: [
      { name: 'Git', origin: 'professional' },
      { name: 'GitHub', origin: 'professional' },
    ],
  },
  {
    id: 'migration',
    title: { es: 'Migración y modernización tecnológica', en: 'Migration & Modernization' },
    icon: 'refresh',
    skills: [
      { name: 'Migración Cells 4 → Cells 5', origin: 'professional' },
      { name: 'Migración ACIS 7 → ACIS 9', origin: 'professional' },
      { name: 'Resolución de vulnerabilidades', origin: 'professional' },
      { name: 'Adaptación de componentes web', origin: 'professional' },
    ],
  },
  {
    id: 'ai-dev',
    title: { es: 'Inteligencia artificial aplicada al desarrollo', en: 'AI Applied to Development' },
    icon: 'sparkles',
    skills: [
      { name: 'Asistentes de programación con IA', origin: 'learning' },
      { name: 'Apoyo a refactorización y testing', origin: 'learning' },
      { name: 'Aprendizaje técnico acelerado con IA', origin: 'learning' },
    ],
  },
];

export const PERSONAL_PROJECTS: PersonalProject[] = [
  {
    id: 'moneyflow',
    title: { es: 'MoneyFlow — Finanzas Personales', en: 'MoneyFlow — Personal Finance' },
    description: {
      es: 'Aplicación web de finanzas personales con React, TypeScript, Vite y Supabase. Incluye presupuestos mensuales, suscripciones, modo local con IndexedDB, autenticación con Row Level Security y suite de tests unitarios (Vitest) y E2E (Playwright).',
      en: 'Personal finance web app built with React, TypeScript, Vite, and Supabase. Features monthly budgets, recurring subscriptions, IndexedDB local mode, RLS authentication, and Vitest + Playwright E2E test suites.',
    },
    technologies: ['TypeScript', 'React', 'Vite', 'Supabase', 'IndexedDB', 'Vitest', 'Playwright'],
    filterGroup: 'testing',
    githubUrl: 'https://github.com/J0rg304/moneyFlow',
    imageAlt: {
      es: 'Vista esquemática del panel financiero de MoneyFlow con métricas e historial',
      en: 'Schematic preview of MoneyFlow financial dashboard and history',
    },
    previewKind: 'moneyflow',
    featured: true,
  },
  {
    id: 'cartelera-cines',
    title: { es: 'Cartelera Cines', en: 'Cinema Listings App' },
    description: {
      es: 'Aplicación web full-stack para consultar cartelera y próximas funciones con filtrado por título o género. Backend en Spring Boot y MySQL, interfaz en HTML5, CSS3 y JavaScript, y empaquetado con Docker.',
      en: 'Full-stack web app to browse cinema listings and upcoming showtimes with title and genre filtering. Powered by Spring Boot and MySQL, frontend in HTML5/CSS3/JS, and containerized with Docker.',
    },
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Spring Boot', 'Docker', 'MySQL'],
    filterGroup: 'backend',
    githubUrl: 'https://github.com/J0rg304/CarteleraCines',
    image: '/cine.jpg',
    imageAlt: {
      es: 'Cartel luminoso de cine representando la aplicación Cartelera Cines',
      en: 'Cinema marquee representing the Cinema Listings web application',
    },
    previewKind: 'image',
  },
  {
    id: 'aplicacion-deportiva',
    title: { es: 'Aplicación Deportiva NFL', en: 'NFL Sports Tracker' },
    description: {
      es: 'Aplicación web desarrollada en Java con Spring Boot que integra APIs deportivas REST para consultar resultados, estadísticas y clasificaciones de la NFL, con favoritos y filtrado por jornada.',
      en: 'Web application built in Java and Spring Boot integrating sports REST APIs to display live NFL scores, stats, and standings with favorite teams and matchday filtering.',
    },
    technologies: ['Java', 'Spring Boot', 'REST API'],
    filterGroup: 'backend',
    githubUrl: 'https://github.com/J0rg304/AplicacionDeportiva',
    image: '/nfl.jpg',
    imageAlt: {
      es: 'Estadio de fútbol americano representando la aplicación deportiva NFL',
      en: 'American football stadium representing the NFL sports tracker application',
    },
    previewKind: 'image',
  },
  {
    id: 'tiempo-react',
    title: { es: 'App del Tiempo', en: 'Weather Forecast App' },
    description: {
      es: 'Aplicación web interactiva en React para consultar en tiempo real temperatura, humedad, viento y mapas meteorológicos de cualquier ciudad mediante APIs externas y diseño responsive.',
      en: 'Interactive React web application to inspect real-time temperature, humidity, wind speed, and weather maps for any city via external APIs.',
    },
    technologies: ['React', 'JavaScript', 'REST API'],
    filterGroup: 'frontend',
    liveUrl: 'https://stunning-mermaid-7979ad.netlify.app/',
    imageAlt: {
      es: 'Vista esquemática de la aplicación meteorológica en React',
      en: 'Schematic preview of the React weather forecast application',
    },
    previewKind: 'weather',
  },
  {
    id: 'sistema-reservas',
    title: { es: 'Sistema de Reservas', en: 'Booking Management System' },
    description: {
      es: 'Aplicación de gestión de reservas desarrollada en Java con JDBC y MySQL bajo arquitectura DAO. Incluye roles de cliente y administrador, control de solapamientos, cancelaciones y estadísticas de uso.',
      en: 'Reservation management application developed in Java with JDBC and MySQL following a DAO architecture, featuring role-based access, overlap validation, cancellations, and usage stats.',
    },
    technologies: ['Java', 'JDBC', 'MySQL', 'DAO'],
    filterGroup: 'backend',
    githubUrl: 'https://github.com/J0rg304/Reservas',
    imageAlt: {
      es: 'Vista esquemática del sistema de gestión de reservas con arquitectura DAO',
      en: 'Schematic preview of the Java DAO booking management system',
    },
    previewKind: 'booking',
  },
];

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    id: 'dam',
    degree: {
      es: 'Grado Superior en Desarrollo de Aplicaciones Multiplataforma (DAM)',
      en: 'Higher Technician in Multiplatform Application Development (DAM)',
    },
    institution: 'I.E.S. Santa Ana y San Rafael',
    period: '2024 – 2025',
    level: { es: 'Formación Profesional Superior', en: 'EQF Level 5 · Higher Vocational' },
  },
  {
    id: 'daw',
    degree: {
      es: 'Grado Superior en Desarrollo de Aplicaciones Web (DAW)',
      en: 'Higher Technician in Web Application Development (DAW)',
    },
    institution: 'I.E.S. Francisco de Quevedo',
    period: '2022 – 2024',
    level: { es: 'Formación Profesional Superior', en: 'EQF Level 5 · Higher Vocational' },
  },
  {
    id: 'smr',
    degree: {
      es: 'Sistemas Microinformáticos y Redes (SMR)',
      en: 'Microcomputer Systems & Networks (SMR)',
    },
    institution: 'Instituto Tajamar',
    period: '2020 – 2022',
    level: { es: 'Formación Profesional Grado Medio', en: 'EQF Level 4 · Intermediate Vocational' },
  },
];
