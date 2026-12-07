/**
 * Fuente única de verdad del portafolio.
 * Origen: public/Ronald_Mosquera_CV_Corporativo.pdf
 * Cualquier cambio de texto debe hacerse aquí, no dentro de los componentes.
 */

export const site = {
  name: "Ronald David Mosquera Colina",
  shortName: "Ronald Mosquera",
  url: "https://www.ronaldmosquera.com",
  headline: "AI Engineer (Agentes) | Técnico en Redes Corporativas, Linux y Ciberseguridad",
  title: "Ronald Mosquera | AI Engineer, Redes Corporativas, Linux y Ciberseguridad",
  description:
    "AI Engineer (agentes) y técnico en redes corporativas, Linux y ciberseguridad en Valencia. Sistemas multi-agente con Python, Docker y servidores Linux. Incorporación inmediata, presencial, híbrido o remoto.",
  location: "Valencia, España",
  cvPath: "/Ronald_Mosquera_CV_Corporativo.pdf",
  cvDownloadName: "Ronald_Mosquera_CV.pdf",
} as const;

export const contact = {
  email: "ronaldmosquera.dev@gmail.com",
  // El portafolio ya mostraba el teléfono públicamente, se mantiene.
  phoneDisplay: "+34 642 845 400",
  phoneHref: "tel:+34642845400",
  web: "www.ronaldmosquera.com",
  webHref: "https://www.ronaldmosquera.com",
  linkedin: "https://linkedin.com/in/ronald-it",
  github: "https://github.com/RONALD-Mosquera",
  whatsapp: "https://wa.me/34642845400",
} as const;

export const availability = {
  badge: "Incorporación inmediata",
  summary:
    "Busco puesto presencial o híbrido en Valencia y alrededores, o en remoto.",
  roles: [
    "Redes Corporativas",
    "NOC",
    "Soporte IT N2/N3",
    "Linux",
    "Ciberseguridad",
    "Desarrollo con Python e IA",
  ],
} as const;

export const hero = {
  valueProp: [
    "Años de campo en redes y conectividad empresarial, combinados con desarrollo en Python, servidores Linux y sistemas con agentes de IA.",
    "Del router y la fibra al servidor Linux, el backend y los agentes de IA en producción.",
  ],
  badges: ["Valencia, España", "Disponible de inmediato", "Presencial · Híbrido · Remoto"],
} as const;

export const about = {
  paragraphs: [
    "Llevo años trabajando sobre el terreno en redes y conectividad para empresas: instalo y configuro routers, switches, VPN y teléfonos IP, y resuelvo averías de nivel 2 y 3 con trato directo al cliente.",
    "En paralelo desarrollo software propio con Python, administro servidores Linux y construyo sistemas con agentes de IA que ya funcionan en producción. Me resulta fácil dominar herramientas nuevas y resolver incidencias bajo presión.",
    "Haber creado y gestionado negocios propios me ayuda a entender rápido lo que necesita el cliente.",
  ],
  pillars: [
    { label: "Infraestructura y redes", detail: "Routers, switches, VPN, fibra FTTH/GPON, soporte N2/N3" },
    { label: "Linux y seguridad", detail: "Servidores VPS, Docker, túneles SSH, Cloudflare Zero-Trust" },
    { label: "Backend e IA", detail: "Python, Django/FastAPI, agentes, OCR y RAG en producción" },
  ],
} as const;

export const projects = {
  featured: [
    {
      id: "simbionte",
      title: "Simbionte",
      kind: "SaaS / app para restaurantes",
      url: "https://simbionte.net",
      image: "/projects/simbionte.png",
      gradient: "from-blue-600 to-cyan-400",
      metrics: [
        { value: "1+7", label: "agentes" },
        { value: "+590", label: "tests automáticos" },
      ],
      highlights: [
        {
          title: "Orquestación multi-agente",
          text: "1 agente coordinador y 7 de apoyo comparten un documento maestro para organizar desarrollo, pruebas y reglas de negocio.",
        },
        {
          title: "IA dual: OCR + RAG",
          text: "Gemini extrae datos de facturas y albaranes. DeepSeek responde en un chat conectado solo a los datos reales de cada restaurante, sin inventar cifras y con el coste por cliente controlado.",
        },
        {
          title: "Backend e infraestructura",
          text: "Django, Celery, Redis y PostgreSQL; almacenamiento S3; bancos con Plaid; suscripciones con Lemon Squeezy; WhatsApp automatizado con n8n; despliegue en Railway y Vercel.",
        },
      ],
      stack: ["Python", "Django", "Celery", "Redis", "PostgreSQL", "S3", "Plaid", "Lemon Squeezy", "n8n", "Gemini", "DeepSeek", "Railway", "Vercel"],
    },
    {
      id: "sofia",
      title: "SOFIA IA",
      kind: "Backend en Python · Linux y seguridad",
      url: "#arquitectura",
      image: null,
      gradient: "from-purple-600 to-indigo-400",
      metrics: [
        { value: "Docker", label: "operación continua en Vultr" },
        { value: "Zero-Trust", label: "SSH sobre Cloudflare" },
      ],
      highlights: [
        {
          title: "Backend, Linux y seguridad",
          text: "Desarrollo en Python y operación continua con Docker sobre un VPS Linux (Vultr).",
        },
        {
          title: "Monitoreo y accesos",
          text: "Monitoreo activo contra fallos silenciosos y accesos protegidos mediante túneles SSH sobre Cloudflare Zero-Trust.",
        },
      ],
      stack: ["Python", "Docker", "Docker Compose", "Linux", "Vultr", "SSH", "Cloudflare Zero-Trust"],
    },
  ],
  archive: [
    {
      title: "Inside Hair",
      period: "Mar. – Sept. 2023",
      text: "Mantenimiento y soporte técnico de su plataforma de cursos y tienda online (WordPress, Django y React), integración de pagos y resolución de incidencias diarias.",
    },
    {
      title: "World Live Music",
      period: "2019 – 2022",
      text: "Plataforma web propia para músicos y desarrollos puntuales en Python (Django/Flask) y WordPress.",
    },
  ],
} as const;

export const stack = [
  {
    id: "ia",
    category: "IA y Agentes",
    items: [
      "Flujos multi-agente organizados por funciones",
      "Integración de modelos: Gemini, DeepSeek, Claude",
      "Lectura automática de facturas y tickets (OCR)",
      "Chats conectados a datos reales por cliente (RAG)",
      "Automatizaciones con n8n y WhatsApp",
    ],
  },
  {
    id: "programacion",
    category: "Programación y Datos",
    items: [
      "Python (Django y FastAPI)",
      "PostgreSQL y Redis",
      "Tareas en segundo plano con Celery",
      "Desarrollo de APIs",
      "Integración bancaria (Plaid)",
      "Pasarelas de suscripción (Lemon Squeezy)",
      "Pruebas automáticas",
    ],
  },
  {
    id: "linux",
    category: "Linux y Seguridad",
    items: [
      "Administración de servidores Linux (VPS en Vultr)",
      "Docker y Docker Compose",
      "Túneles SSH y Cloudflare (Zero-Trust)",
      "Cifrado de datos",
      "Despliegues en Railway y Vercel",
      "Máster en Ciberseguridad",
    ],
  },
  {
    id: "redes",
    category: "Redes y Soporte IT",
    items: [
      "Redes corporativas (Movistar Fusión Empresas)",
      "Routers, switches, VPN y teléfonos IP",
      "Firewalls, DMZ y VLAN",
      "TCP/IP",
      "Fibra óptica (FTTH/GPON)",
      "Resolución de averías de nivel 2 y 3",
    ],
  },
  {
    id: "web",
    category: "Web y Otros",
    items: [
      "JavaScript, TypeScript, React y Next.js",
      "Tailwind CSS",
      "Git y GitHub",
      "WordPress",
      "SAP y Spec (control logístico)",
    ],
  },
] as const;

export const experience = [
  {
    role: "AI Engineer (Agentes) y Desarrollador Backend",
    company: "Celeste Global Ventures · Proyectos propios / Autónomo",
    place: "Remoto",
    period: "Ene. 2026 – Actualidad",
    current: true,
    bullets: [
      "Desarrollo integral de Simbionte: arquitectura multi-agente, OCR con Gemini, RAG con DeepSeek, Django/Celery/Redis/PostgreSQL, S3, Plaid, Lemon Squeezy, n8n/WhatsApp y más de 590 tests.",
      "Operación segura de SOFIA IA en Linux/Docker/Vultr con túneles SSH y Cloudflare.",
    ],
  },
  {
    role: "Técnico Especialista en Redes de Empresas (Movistar Fusión Empresas)",
    company: "Grupo Elecnor · Plantilla propia",
    place: "Comunidad Valenciana",
    period: "Jun. 2025 – Dic. 2026",
    current: false,
    bullets: [
      "Incorporación a plantilla propia tras trayectoria previa como colaborador externo.",
      "Instalación, configuración y puesta en marcha de routers, switches, VPN, teléfonos IP y fibra óptica en oficinas y empresas.",
      "Diagnóstico y resolución de averías de red de nivel 2 y 3 cumpliendo SLAs y con trato directo al cliente.",
    ],
  },
  {
    role: "Técnico Colaborador de Redes y Fibra Óptica (Autónomo)",
    company: "Proyectos para Grupo Elecnor, ZENER y Grupo Obremo",
    place: "Comunidad Valenciana",
    period: "Ago. 2021 – Jun. 2025",
    current: false,
    bullets: [
      "Instalación, mantenimiento y reparación de fibra óptica (FTTH) y redes para Movistar, O2, Masorange, Orange y Vodafone.",
      "Configuración de redes locales, IPs fijas, DMZ, reglas básicas de firewall y troubleshooting TCP/IP.",
      "Gestión autónoma de agenda y certificación en planta interna y externa.",
    ],
  },
  {
    role: "Mantenimiento Web y Proyectos Puntuales (Freelance)",
    company: "Inside Hair, World Live Music y encargos en Valencia",
    place: "Valencia",
    period: "2019 – 2023",
    current: false,
    bullets: [
      "Soporte técnico y evolución de la plataforma de cursos y e-commerce de Inside Hair (WordPress, Django, React).",
      "Proyectos propios y a medida en Python (Django/Flask) y WordPress.",
    ],
  },
  {
    role: "Experiencia anterior: logística y negocios propios",
    company: "Valencia, España",
    place: "Etapa previa",
    period: "2018 – 2022",
    current: false,
    bullets: [
      "Puesto de Control en STEF (MercaValencia, Ago. 2019 – Jul. 2022): operativa logística con SAP y Spec.",
      "Creación y dirección de negocios propios en comercio y restauración (incluidos dos locales en Valencia): trato al cliente, gestión de equipos y toma de decisiones.",
    ],
  },
] as const;

export const education = {
  highlight: {
    title: "Máster en Ciberseguridad",
    institution: "ESNECA Business School",
    period: "Jun. 2024 – Mar. 2025",
    grade: "9,5/10",
    text: "Seguridad en redes, protección de sistemas y gestión de seguridad de la información (ISO/IEC).",
  },
  degrees: [
    {
      title: "Licenciatura en Música",
      institution: "Universidad Centroccidental Lisandro Alvarado (UCLA)",
      period: "2011 – 2015",
      text: "Estudios superiores y trayectoria como instrumentista en el Sistema de Orquestas.",
    },
    {
      title: "Estudios en Ingeniería Electrónica",
      institution: "UNEXPO",
      period: "",
      text: "Base técnica en electrónica, hardware y telecomunicaciones.",
    },
  ],
  practical: [
    "Python y despliegue/DevOps (Platzi)",
    "Operaciones FTTH, TCP/IP y Prevención de Riesgos Laborales (Grupo Obremo)",
  ],
  languages: [
    { name: "Español", level: "Nativo" },
    {
      name: "Inglés técnico",
      level: "Lectura fluida de documentación, código y manuales; mejorando conversación",
    },
  ],
} as const;

export const navLinks = [
  { href: "#sobre-mi", label: "Sobre mí" },
  { href: "#proyectos", label: "Proyectos" },
  { href: "#stack", label: "Stack" },
  { href: "#experiencia", label: "Experiencia" },
  { href: "#formacion", label: "Formación" },
  { href: "#contacto", label: "Contacto" },
] as const;
