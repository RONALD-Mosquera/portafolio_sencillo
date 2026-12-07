# Portafolio Profesional — Ronald David Mosquera Colina

Portafolio personal ([www.ronaldmosquera.com](https://www.ronaldmosquera.com)) construido con **Next.js 16 (App Router, exportación estática)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion** y **React Three Fiber / Three.js**.

---

## Características Principales

- **Única Fuente de Verdad ([`lib/content.ts`](./lib/content.ts)):** Toda la información biográfica, proyectos destacados (**Simbionte** y **SOFIA IA**), stack en 5 bloques, timeline de experiencia, formación e idiomas y datos de contacto reside centralizada y sincronizada con el CV descargable en [`public/Ronald_Mosquera_CV_Corporativo.pdf`](./public/Ronald_Mosquera_CV_Corporativo.pdf).
- **Visor 3D Interactivo de SOFIA IA ([`components/Sofia3DDiagram.tsx`](./components/Sofia3DDiagram.tsx), [`components/sofia-3d/`](./components/sofia-3d)):**
  - Topología dual automática según la proporción real del canvas (`portrait` vertical en móvil / `landscape` en escritorio) con encuadre dinámico de cámara (`fitDistance`).
  - Separación *Canvas / Paneles* en `< 1024px` (simulador de carga/riesgo e inspector de nodos con pestañas y objetivos táctiles de `44px`).
  - Prevención de trampa de scroll en pantallas táctiles (modo cooperativo 1 dedo para scroll / 2 dedos para 3D, con desbloqueo opcional) y pausa automática del bucle WebGL con `IntersectionObserver`.
- **SEO y Metadatos:** `Open Graph`, `Twitter Cards`, URL canónica y datos estructurados `JSON-LD` (`schema.org/Person`) en [`app/layout.tsx`](./app/layout.tsx).

---

## Estructura del Repositorio

```text
├── app/
│   ├── layout.tsx          # Metadatos SEO, fuentes Geist y JSON-LD
│   ├── page.tsx            # Composición principal de secciones
│   └── globals.css         # Tokens de tema Tailwind v4 y estilos accesibles
├── components/
│   ├── Navbar.tsx          # Navegación fija responsive
│   ├── Hero.tsx            # Presentación, disponibilidad y descarga de CV
│   ├── About.tsx           # Propuesta de valor híbrida (Redes/Linux + Python/IA)
│   ├── Projects.tsx        # Casos de estudio (Simbionte, SOFIA IA) y archivo
│   ├── ArchitectureSection.tsx # Sección del visor 3D + modal pantalla completa
│   ├── Sofia3DDiagram.tsx  # Contenedor adaptativo 3D y control de gestos
│   ├── sofia-3d/           # Escena R3F, nodos, flujo de datos, layout y HUD
│   ├── BackendModal.tsx    # Diagramas 2D técnicos y visor 3D integrado
│   ├── Skills.tsx          # Stack tecnológico en 5 bloques
│   ├── Experience.tsx      # Timeline cronológico
│   ├── Education.tsx       # Formación destacada (Máster 9,5/10) e idiomas
│   ├── Contact.tsx         # Contacto, redes y disponibilidad inmediata
│   └── AIChatWidget.tsx    # Asistente interactivo de contacto
├── lib/
│   ├── content.ts          # Fuente única de verdad del contenido
│   ├── useMediaQuery.ts    # Hooks SSR-safe (puntero táctil, motion, breakpoints)
│   └── useSofiaStore.ts    # Estado Zustand del simulador 3D
└── public/                 # Assets estáticos y CV en PDF
```

---

## Desarrollo y Build Estático

```bash
npm ci
npm run dev       # Servidor de desarrollo en http://localhost:3000
npm run lint      # ESLint
npx tsc --noEmit  # Verificación de tipos TypeScript
npm run build     # Exportación estática en ./out
```
