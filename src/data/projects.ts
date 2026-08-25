export interface Project {
  slug: string;
  name: string;
  tagline: string;
  problem: string;
  solution: string;
  decision: string;
  result: string;
  stack: string[];
  repo: string;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    slug: "barrido",
    name: "Barrido",
    tagline: "Cruce automático de tickets solares contra un portal ExtJS",
    problem:
      "El equipo verificaba a mano, ticket por ticket, el estado de proyectos de net metering en el portal de LUMA Energy (la utility eléctrica de Puerto Rico), cruzando los datos contra HubSpot y una hoja de Google Sheets con más de 143.000 filas históricas.",
    solution:
      "Un clasificador por regex separa tickets legacy (Google Sheets) de digitales (portal LUMA vía login SSO), automatiza el scraping del portal y consolida todo en un export a CSV/Excel, con un modo batch que se integra a n8n para notificar por correo sin intervención manual.",
    decision:
      "El portal de LUMA corre sobre Ext.NET/ExtJS dentro de un iframe, así que los selectores DOM normales no funcionan. La solución fue evaluar Ext.ComponentQuery directamente dentro del iframe y hacer clics por coordenadas físicas sumando su offset, esperando con wait_for_function en vez de evaluate para detectar tabs. La sesión de Chrome se mantiene viva vía CDP en el puerto 9222 para que varias cuentas no tengan que re-loguearse.",
    result:
      "201 tests automatizados, índice O(1) en memoria sobre 143K filas de Sheets, un modelo de ML (RandomForest + TF-IDF) que predice el resultado de un barrido antes de correrlo, y recuperación automática si el navegador crashea a mitad de proceso.",
    stack: ["Python", "Playwright", "Chrome DevTools Protocol", "scikit-learn", "n8n", "Azure AD B2C"],
    repo: "https://github.com/JEAS04/Barrido",
    featured: true,
  },
  {
    slug: "ssauto",
    name: "SSAuto",
    tagline: "Automatización de escritorio para soporte de partners Sunrun",
    problem:
      "Los agentes de soporte perdían minutos por ticket armando evidencia a mano: capturar pantallas de 3-4 apps distintas (Wolkbox, B2Chat, correo, calendario), subirlas por separado a HubSpot y Sunrun, y comparar datos entre ambos sistemas campo por campo.",
    solution:
      "Una app de escritorio en Python con captura de región configurable por app y monitor, cola de imágenes con subida por lote (una nota HubSpot con todas las imágenes embebidas, o adjuntos en lote a Sunrun), y un comparador de datos con matching fuzzy para detectar discrepancias entre fuentes.",
    decision:
      "Arquitectura de plugins: cada destino (HubSpot, Sunrun) hereda de una clase base y la UI nunca importa Selenium directamente. Un decorador de reintento (@_retry_stale) absorbe los re-renders del DOM de React que rompían los clics a mitad de flujo.",
    result:
      "359 tests automatizados, distribución firmada con PyInstaller + InnoSetup, y credenciales guardadas en el Administrador de Credenciales de Windows vía keyring en vez de en texto plano.",
    stack: ["Python", "CustomTkinter", "Selenium", "Playwright", "RapidFuzz", "PyInstaller"],
    repo: "https://github.com/JEAS04/SSAUTO---PYTHON",
    featured: true,
  },
  {
    slug: "planetsolaros",
    name: "Planet Solar OS",
    tagline: "Demo de un sistema único para reemplazar 18 portales",
    problem:
      "Modelar cómo se vería un sistema centralizado que reemplace los 18 portales distintos que el equipo maneja hoy para mover un proyecto solar a través de sus 46 etapas, respetando 15 roles de acceso diferentes.",
    solution:
      "Backend en Node/Express con SQLite y autenticación JWT + scrypt; frontend en JavaScript vanilla con módulos ES, compilado incrementalmente con Vite y TypeScript (allowJs) para poder tipar el proyecto sin reescribirlo de una.",
    decision:
      "Mantener el frontend sin framework fue deliberado: simula con más fidelidad las restricciones del sistema real que este demo busca reemplazar, en vez de partir de una base más cómoda pero menos representativa.",
    result:
      "Cobertura en tres capas — node:test para la API, Vitest para unitarios y Playwright para end-to-end — sobre un sistema con 18 portales y 46 stages simulados.",
    stack: ["Node.js", "TypeScript", "Vite", "SQLite", "Playwright", "JWT"],
    repo: "https://github.com/JEAS04/PlanetSolarOS",
    featured: true,
  },
  {
    slug: "carlead360",
    name: "Carlead360",
    tagline: "CRM SaaS multi-tenant con IA de voz para concesionarios",
    problem:
      "Concesionarios de autos en Puerto Rico atienden leads por WhatsApp y llamada sin un sistema que centralice contacto → vehículo → deal → cita, y sin forma de escalar la atención fuera de horario.",
    solution:
      "CRM multi-tenant donde cada concesionario es un tenant aislado, con una capa de IA encima: webhook de WhatsApp Cloud API, llamadas por Twilio, voz sintetizada con ElevenLabs y transcripción con Deepgram/Whisper.",
    decision:
      "El aislamiento multi-tenant es manual — Prisma no lo fuerza a nivel de esquema — así que cada método de repositorio filtra por dealer explícitamente, respaldado por una batería de tests que actúa de red de seguridad ante cualquier fuga entre tenants. Arquitectura organizada por dominio en vez de MVC genérico.",
    result:
      "Stack completo dockerizado (Postgres + Prisma), pensado desde el diseño para clonarse como base de los próximos sistemas del mismo modelo de negocio.",
    stack: ["Node.js", "TypeScript", "PostgreSQL", "Prisma", "Twilio", "ElevenLabs", "Docker"],
    repo: "https://github.com/JEAS04/carlead360-v2",
    featured: true,
  },
];
