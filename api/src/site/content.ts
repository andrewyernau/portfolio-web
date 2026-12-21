export type Locale = "es" | "en";
export type Section = "home" | "cv" | "projects" | "articles" | "contact";

export const sections: Section[] = ["home", "cv", "projects", "articles", "contact"];

export const slugs: Record<Locale, Record<Section, string>> = {
  es: { home: "", cv: "cv", projects: "proyectos", articles: "articulos", contact: "contacto" },
  en: { home: "", cv: "cv", projects: "projects", articles: "articles", contact: "contact" },
};

export const EMAIL = "contact@yernau.com";
export const GITHUB = "https://github.com/andrewyernau";
export const LINKEDIN = "https://www.linkedin.com/in/andr%C3%A9-yermak-naumenko-b8489a21a";
export const NAME = "André Yermak Naumenko";

export type Link = { label: string; href: string };
export type Row = { label: string; value: string };
export type Entry = { when: string; title: string; where?: string; points?: string[]; text?: string };

export type DiagramGroup = { title: string; linked?: boolean; items: { name: string; address?: string }[] };
export type Diagram = {
  label: string;
  caption: string;
  internet: Row;
  edge: Row;
  devices: Row;
  publicLink: string;
  tunnelLink: string;
  privateLink: string;
  server: Row;
  throughProxy: string;
  proxy: Row;
  direct: string;
  privateOnly: string;
  proxied: DiagramGroup[];
  unproxied: DiagramGroup[];
  restricted: DiagramGroup[];
  backup: string;
};

export type Project = {
  id: string;
  title: string;
  summary: string;
  details: string[];
  tags: string[];
  links?: Link[];
  diagram?: Diagram;
};
export type ProjectGroup = { title: string; projects: Project[] };

/** Boxes side by side, one column per alternative. */
export type Comparison = { label: string; caption: string; columns: { title: string; items: string[] }[] };

/** Messages between participants, read from top to bottom. Lanes count from 0, at most four. */
export type Sequence = {
  label: string;
  caption: string;
  lanes: string[];
  steps: { from: number; to: number; text: string }[];
};

/** Rows of segments over time. A size goes from 1 to 6 and sets the segment's relative width. */
export type Timeline = {
  label: string;
  caption: string;
  rows: { title: string; segments: { kind: "run" | "fail" | "wait" | "done"; text: string; size: 1 | 2 | 3 | 4 | 5 | 6 }[] }[];
};

/**
 * Text between dollar signs, in any block, is a formula in LaTeX. A `math`
 * block is a formula on a line of its own.
 */
export type Block =
  | { kind: "p"; text: string }
  | { kind: "math"; tex: string }
  | { kind: "h2"; text: string }
  | { kind: "code"; text: string }
  | { kind: "table"; caption?: string; head: string[]; rows: string[][]; numeric: number[] }
  | ({ kind: "comparison" } & Comparison)
  | ({ kind: "sequence" } & Sequence)
  | ({ kind: "timeline" } & Timeline)
  | ({ kind: "bits" } & BitFields)
  | ({ kind: "flow" } & Flow);

/** A flowchart that goes down step by step. A question goes on when the answer is yes and leaves to its side, to `no`, otherwise. */
export type Flow = {
  label: string;
  caption: string;
  yes: string;
  no: string;
  steps: ({ kind: "do" | "end"; text: string } | { kind: "ask"; text: string; no: string })[];
};

/** Numbers split into their bit fields, one row per number. */
export type BitFields = {
  label: string;
  caption: string;
  rows: { title: string; fields: { name: string; bits: string; meaning: string }[] }[];
};

export type Article = { id: string; title: string; date: string; summary: string; body: Block[]; links?: Link[] };
export type Report = { title: string; summary: string; authors: string; href: string };

export type Content = {
  ui: {
    nav: Record<Section, string>;
    navLabel: string;
    otherLocale: string;
    otherLocaleLabel: string;
    skip: string;
    previous: string;
    next: string;
    footer: string;
    backToProjects: string;
    backToArticles: string;
    notFoundTitle: string;
    notFoundText: string;
    notFoundLink: string;
    errorTitle: string;
    errorText: string;
  };
  home: { description: string; lede: string; paragraphs: string[]; areasTitle: string; areas: Row[] };
  cv: {
    title: string;
    description: string;
    pdf: string;
    experienceTitle: string;
    experience: Entry[];
    infrastructureTitle: string;
    infrastructure: Entry[];
    educationTitle: string;
    education: Entry[];
    eventsTitle: string;
    events: Entry[];
    skillsTitle: string;
    skills: Row[];
    languagesTitle: string;
    languages: Row[];
    otherTitle: string;
    other: Entry[];
  };
  projects: { title: string; description: string; groups: ProjectGroup[] };
  articles: {
    title: string;
    description: string;
    articlesTitle: string;
    items: Article[];
    reportsTitle: string;
    reportsIntro: string;
    reportLink: string;
    reports: Report[];
  };
  contact: {
    title: string;
    description: string;
    intro: string;
    channels: { email: string; github: string; linkedin: string; location: string; locationValue: string };
    formTitle: string;
    name: string;
    email: string;
    message: string;
    messageHint: string;
    submit: string;
    sending: string;
    sentTitle: string;
    sentText: string;
    sendAnother: string;
    errors: { name: string; email: string; message: string };
    limited: string;
    failure: string;
  };
};

const REPORTS = "https://github.com/andrewyernau/tex-projects/tree/main";

export const content: Record<Locale, Content> = {
  es: {
    ui: {
      nav: { home: "Inicio", cv: "Currículum", projects: "Proyectos", articles: "Artículos", contact: "Contacto" },
      navLabel: "Secciones",
      otherLocale: "English",
      otherLocaleLabel: "Read in English",
      skip: "Saltar al contenido",
      previous: "Anterior",
      next: "Siguiente",
      footer: "Sin rastreadores de terceros.",
      backToProjects: "Todos los proyectos",
      backToArticles: "Todos los artículos",
      notFoundTitle: "Página no encontrada",
      notFoundText: "Esa dirección no existe en este sitio.",
      notFoundLink: "Volver al inicio",
      errorTitle: "Algo ha fallado",
      errorText: "El error es mío. Inténtalo de nuevo en unos minutos.",
    },
    home: {
      description: "Ingeniero telemático e ingeniero de datos en Murcia. Datos en tiempo real, infraestructura propia, telecomunicaciones y hardware.",
      lede: "Ingeniero telemático. Trabajo como ingeniero de datos en Setenova y mantengo mi propia infraestructura desde 2020.",
      paragraphs: [
        "Estudié en la Universidad Politécnica de Cartagena. He trabajado en una plataforma de visión por computador para seguridad y en proyectos de ciudades inteligentes, con muchas soluciones on-premise.",
        "Fuera del trabajo opero mis propios servicios en Linux, entre ellos dos productos SaaS. Ahí he aprendido casi todo lo que sé sobre mantener un sistema en pie, también porque se me ha roto más de una vez.",
        "Me gusta automatizar lo que se repite y aprender rápido lo que todavía no sé.",
      ],
      areasTitle: "En qué trabajo",
      areas: [
        { label: "Datos", value: "Flujos en tiempo real con Kafka, PostgreSQL y S3 detrás de FastAPI. Pipelines con Airflow, arquitectura medallion y técnicas de series temporales para envejecer el dato." },
        { label: "Infraestructura", value: "Linux, Docker, HAProxy, OpenTofu y Prometheus. Despliegues on-premise y en la nube, validados con SLA y objetivos medibles." },
        { label: "Telecomunicaciones", value: "Lo que vi en la carrera sobre señales, radioenlaces y propagación, técnicas de acceso múltiple y redes con TCP/IP, MPLS y OSPF." },
        { label: "Hardware", value: "Diseño digital en VHDL sobre ZedBoard, ensamblador para el PIC16F876A y sistemas embebidos en el eCTF de MITRE." },
        { label: "Software", value: "Python, Rust, TypeScript, Java, C y SQL. Herramientas de desarrollo, backend y experimentos de aprendizaje automático." },
      ],
    },
    cv: {
      title: "Currículum",
      description: "Experiencia, formación y habilidades de André Yermak Naumenko.",
      pdf: "Descargar en PDF (en inglés)",
      experienceTitle: "Experiencia",
      experience: [
        {
          when: "may. 2026 a hoy",
          title: "Ingeniero de datos",
          where: "Setenova",
          points: [
            "Plataforma de visión por computador con más de 20 cámaras simultáneas y entre 100 y 200 fotogramas por segundo de metadatos en tiempo real, que pasan por Kafka hasta PostgreSQL y S3 detrás de un servicio FastAPI.",
            "Definí el SLA del sistema, lo convertí en objetivos medibles y los uso para validar cada despliegue.",
            "Ciclo de vida del dato sobre una arquitectura medallion, con técnicas de series temporales para envejecer el dato en crudo.",
            "Despliegue de la misma plataforma on-premise y en la nube, en entornos muy distintos entre sí.",
            "Pipelines de Airflow para APIs públicas de ciudad inteligente. Versionado, releases e integración continua con GitHub Actions.",
          ],
        },
        {
          when: "oct. 2025 a may. 2026",
          title: "Prácticas de ingeniería de datos",
          where: "Setenova",
          points: [
            "Integración y procesamiento de fuentes heterogéneas, análisis de datos de protocolos en tiempo real y visualización de datos de tráfico.",
            "Streaming de vídeo por RTSP con MediaMTX, detección con modelos como YOLO y RF-DETR, mensajería con Kafka y visualización de toda esa información a nivel de negocio en el frontend.",
          ],
        },
      ],
      infrastructureTitle: "Infraestructura propia",
      infrastructure: [
        {
          when: "2020 a hoy",
          title: "Servicios autoalojados en Linux",
          where: "Dominios, productos SaaS y webs que opero yo mismo",
          points: [
            "Varios dominios y dos productos propios, Kubo para alojar servidores de juegos y Nutria para nutrición y entrenamiento.",
            "Docker, HAProxy, Prometheus, OpenTofu, DNS, correo y certificados de Let's Encrypt.",
            "Dos caídas reales, ambas recuperadas. Una fue una dependencia de Node rota y la otra un panel de juegos completo que restauré desde copias. Encontré la causa y cambié el proceso en los dos casos.",
          ],
        },
      ],
      educationTitle: "Formación",
      education: [
        { when: "2021 a 2026", title: "Grado en Ingeniería Telemática", where: "Universidad Politécnica de Cartagena. Intercambios en Dublín y Malta.", text: "Trabajo de Fin de Grado sobre estilometría en ajedrez, con un 10/10 y propuesto a matrícula de honor." },
        { when: "2018 a 2024", title: "Conservatorio Profesional de Música" },
      ],
      eventsTitle: "Eventos y reconocimientos",
      events: [
        { when: "2026", title: "Segundo puesto en Retos UPCT", text: "Categoría SmartEcoRutas, con un algoritmo heurístico de optimización de rutas." },
        { when: "abr. 2025", title: "eCTF de MITRE", text: "Embedded Capture the Flag, participante." },
        { when: "oct. 2024", title: "Talent4Cyber", text: "Evento de ciberseguridad, participante." },
      ],
      skillsTitle: "Habilidades",
      skills: [
        { label: "Lenguajes", value: "Python, Rust, Java, TypeScript, SQL, C, C#" },
        { label: "Datos", value: "Kafka, PostgreSQL, S3, Airflow, FastAPI, Pandas, NumPy" },
        { label: "Infraestructura", value: "Linux, Docker, HAProxy, OpenTofu, Ansible, GitHub Actions" },
        { label: "Observabilidad", value: "Prometheus, definición de SLA y SLO" },
        { label: "Redes", value: "TCP/IP, DNS, balanceo de carga, TLS y SSH, SMTP, SNMP, MPLS, OSPF, VLAN, RTSP" },
        { label: "Señales y radio", value: "Radioenlaces, modelos de propagación, balance de potencia, acceso múltiple" },
        { label: "Hardware", value: "VHDL, simulación con testbench, ZedBoard, ensamblador PIC" },
        { label: "Herramientas de IA", value: "Claude Code, GitHub Copilot" },
      ],
      languagesTitle: "Idiomas",
      languages: [
        { label: "Español", value: "Nativo" },
        { label: "Ruso", value: "Nativo" },
        { label: "Inglés", value: "C1 (Cambridge)" },
        { label: "Ucraniano", value: "Básico" },
      ],
      otherTitle: "Otras actividades",
      other: [
        { when: "sept. 2025 a hoy", title: "Cofundador de la Asociación Juvenil Gambito de Puente Tocinos", text: "Organización de actividades y eventos, y clases grupales de ajedrez." },
        { when: "jun. 2024 a ene. 2026", title: "Clases extracurriculares de ajedrez y música", text: "Planificación, comunicación y enseñanza personalizada." },
      ],
    },
    projects: {
      title: "Proyectos",
      description: "Productos propios, herramientas, investigación y trabajo de telecomunicaciones y hardware.",
      groups: [
        {
          title: "Productos propios",
          projects: [
            {
              id: "kubo",
              title: "Kubo",
              summary: "Alojamiento de servidores de Minecraft Java y Bedrock, con juego cruzado entre ambos, y bases de datos PostgreSQL, Redis y MongoDB.",
              details: [
                "Tienda y puente de aprovisionamiento entre Stripe y el panel de juegos. El cliente ve recursos exactos y fijos, y el servidor se crea tras confirmarse el pago.",
                "Backend con Bun, Hono y Drizzle, y frontend en React, en inglés y español.",
                "Lo opero sobre mi propia infraestructura, con monitorización privada y copias con simulacro de restauración.",
              ],
              tags: ["Bun", "Hono", "PostgreSQL", "React", "Stripe"],
              links: [{ label: "kubo.csmak.com", href: "https://kubo.csmak.com" }],
            },
            {
              id: "nutria",
              title: "Nutria",
              summary: "Planificación semanal de alimentación y ejercicio basada en evidencia, que aprende de datos reales de reloj, báscula y registro.",
              details: [
                "Cada semana genera el plan de comidas con lista de la compra, el desglose nutricional, el plan de ejercicio, el informe de progreso y una hoja de registro para rellenar.",
                "Parte de datos de composición de USDA FoodData Central, del catálogo de Mercadona y de más de 45 artículos y guías con DOI verificado.",
              ],
              tags: ["Python", "Docker", "PDF"],
              links: [{ label: "nutria.csmak.com", href: "https://nutria.csmak.com" }],
            },
          ],
        },
        {
          title: "Infraestructura",
          projects: [
            {
              id: "selfhosting",
              title: "Autoalojamiento y Linux",
              summary: "Servidor propio con servicios en Docker, detrás de un VPS de entrada y un túnel WireGuard. Este sitio corre ahí.",
              details: [
                "Práctica continua de despliegue, administración de servidores y redes aplicada a servicios reales.",
                "Aloja mis productos y webs, como CSMak, Kubo y Nutria, y webs para terceros, como Kebab Oriental y la Asociación Juvenil Gambito.",
              ],
              tags: ["Linux", "Docker", "Caddy", "HAProxy", "WireGuard", "Tailscale", "restic"],
              links: [
                { label: "csmak.com", href: "https://csmak.com" },
                { label: "kebab-oriental.com", href: "https://kebab-oriental.com" },
                { label: "ajgambitopt.com", href: "https://ajgambitopt.com" },
              ],
              diagram: {
                label: "Esquema del sistema autoalojado",
                caption: "Todo el tráfico público entra por el VPS y llega al servidor por el túnel, sin abrir puertos en su red. Lo privado solo es accesible por Tailscale.",
                internet: { label: "Internet", value: "Visitantes, jugadores y correo" },
                edge: { label: "VPS de entrada", value: "HAProxy y mc-router. Limita conexiones por IP y oculta el servidor." },
                devices: { label: "Mis dispositivos", value: "Teléfono y ordenadores" },
                publicLink: "HTTPS, juegos y correo",
                tunnelLink: "Túnel WireGuard",
                privateLink: "Tailscale",
                server: { label: "Servidor", value: "Linux y contenedores Docker" },
                throughProxy: "Webs",
                proxy: { label: "Caddy", value: "Certificados y proxy inverso" },
                direct: "Directo por el túnel",
                privateOnly: "Solo por Tailscale",
                proxied: [
                  { title: "Públicas", linked: true, items: [
                  { name: "CSMak", address: "csmak.com" },
                  { name: "Kubo", address: "kubo.csmak.com" },
                  { name: "Nutria", address: "nutria.csmak.com" },
                  { name: "Kebab Oriental", address: "kebab-oriental.com" },
                  { name: "AJ Gambito", address: "ajgambitopt.com" },
                  { name: "Portfolio", address: "yernau.com" },
                  { name: "OTracker", address: "tracker.yernau.com" },
                ] },
                  { title: "Herramientas", items: [
                    { name: "Panel de juegos", address: "panel.kubo.csmak.com" },
                    { name: "Webmail", address: "webmail.csmak.com" },
                    { name: "Notas", address: "notes.yernau.com" },
                  ] },
                ],
                unproxied: [
                  { title: "Juegos", items: [{ name: "Wings" }, { name: "Servidores en Docker" }] },
                  { title: "Correo", items: [{ name: "Stalwart" }] },
                ],
                restricted: [
                  { title: "Personal", items: [{ name: "Gestor de contraseñas" }, { name: "Sincronización" }, { name: "SSH" }] },
                ],
                backup: "Copia diaria cifrada con restic hacia el VPS, en modo solo añadir.",
              },
            },
          ],
        },
        {
          title: "Herramientas",
          projects: [
            {
              id: "vetflow",
              title: "vetflow",
              summary: "Orquestador de tareas duradero para Rust y Python que se importa como una librería, sin servidor y con todo el estado en un archivo SQLite.",
              details: [
                "Nace de mantener pipelines en Airflow y querer lo mismo sin desplegar una plataforma. Las tareas son funciones normales y una docena de líneas bastan para un pipeline con caché, reintentos, horario y recuperación tras una caída.",
                "El motor está en Rust y Python usa el mismo a través de PyO3. Cada cambio de estado queda en el almacén, así que una ejecución interrumpida continúa donde se quedó.",
                "Los secretos tienen su propio tipo, que nunca llega al almacén ni a los registros y se borra de memoria al terminar cada intento.",
                "Cualquier programa puede ser una tarea. Arranca con el entorno vacío y recibe sus entradas y secretos por un canal que se abre con un handshake Noise, y los flujos hechos solo de comandos se escriben en TOML.",
                "Código abierto con licencia MIT, publicado en PyPI y crates.io, con línea de comandos para ver y controlar las ejecuciones.",
              ],
              tags: ["Rust", "Python", "PyO3", "SQLite", "tokio", "Noise"],
              links: [
                { label: "Artículo", href: "/es/articulos/vetflow" },
                { label: "Repositorio", href: "https://github.com/ptylabs/vetflow" },
                { label: "Documentación", href: "https://ptylabs.github.io/vetflow" },
              ],
            },
            {
              id: "tmuxxer",
              title: "tmuxxer",
              summary: "Utilidad de terminal en Rust que reúne directorios de proyectos, sesiones de tmux y contenedores Docker en un único selector con fzf.",
              details: [
                "Proyecto compartido, nacido con un amigo para reducir la fricción al cambiar de contexto.",
                "Crea, conecta y cambia sesiones, y adapta su comportamiento según se ejecute dentro o fuera de tmux.",
                "Abre una shell en un contenedor en ejecución y permite configurar atajos y directorios.",
                "Se instala con Cargo y tiene binarios para Linux.",
              ],
              tags: ["Rust", "Linux", "tmux", "fzf", "Docker"],
              links: [{ label: "Repositorio", href: "https://github.com/ptylabs/tmuxxer" }],
            },
            {
              id: "rookt",
              title: "rookt",
              summary: "Extractor en Rust de la base de datos abierta de Lichess, que organiza millones de partidas en archivos por jugador.",
              details: [
                "Descarga, filtra y agrupa las partidas en archivos .pgn.zst individuales, con una interfaz de terminal en vivo.",
                "Nació para preparar los datos del Trabajo de Fin de Grado.",
              ],
              tags: ["Rust", "Datos", "Ajedrez"],
              links: [{ label: "Repositorio", href: "https://github.com/andrewyernau/Rookt" }],
            },
            {
              id: "otracker",
              title: "OTracker",
              summary: "Editor de imagen y vídeo de ptylabs que selecciona y sigue hasta seis objetos con SAM 2.1, enteramente en el navegador.",
              details: [
                "El backend solo sirve el frontend, los modelos y WASM. No hay subidas, base de datos ni inferencia en el servidor.",
                "Exporta PNG y WebP con alfa, WebM VP8 con alfa y MP4 H.264 con fondo de color.",
              ],
              tags: ["TypeScript", "WASM", "SAM 2.1"],
              links: [{ label: "tracker.yernau.com", href: "https://tracker.yernau.com" }],
            },
          ],
        },
        {
          title: "Investigación y retos",
          projects: [
            {
              id: "chess-stylometry",
              title: "Estilometría en ajedrez",
              summary: "Trabajo de Fin de Grado que comprueba si una persona deja una huella reconocible al jugar, sin usar evaluaciones de motor.",
              details: [
                "Pipeline completo con extracción de partidas, imágenes del tablero y mapas de tiempo de decisión, red siamesa con pérdida triplete e inferencia con banco de memoria.",
                "Nota de 10/10 y propuesto a matrícula de honor. Los resultados son modestos y muestran señal, y el artículo los detalla.",
              ],
              tags: ["Python", "Aprendizaje métrico", "Redes siamesas"],
              links: [
                { label: "Artículo", href: "/es/articulos/estilometria-ajedrez" },
                { label: "Repositorio", href: "https://github.com/andrewyernau/tfe_chess_stylometry" },
              ],
            },
            {
              id: "smartecorutas",
              title: "SmartEcoRutas",
              summary: "Segundo puesto en Retos UPCT 2026 con un algoritmo heurístico para optimizar las rutas de recogida de residuos urbanos en Cartagena.",
              details: [
                "El reto parte de datos realistas sobre contenedores y operativa, con el patrocinio de Lhicarsa, la concesionaria del servicio.",
                "El enfoque es heurístico, porque el problema es demasiado grande para resolverlo de forma exacta.",
              ],
              tags: ["Python", "Optimización", "Heurísticas"],
              links: [{ label: "Repositorio del reto", href: "https://github.com/ptylabs/PR-SmartEcoRutas-Solver" }],
            },
          ],
        },
        {
          title: "Telecomunicaciones y hardware",
          projects: [
            {
              id: "digital-hardware",
              title: "Diseño digital y microcontroladores",
              summary: "Prácticas de la carrera en VHDL sobre ZedBoard y en ensamblador para el PIC16F876A.",
              details: [
                "Multiplicador secuencial en VHDL con buses de 18 y 24 bits, control mediante una máquina de estados y salida retenida hasta tener el resultado final, comprobado con testbench.",
                "Divisores de reloj, contadores, decodificadores y temporizadores sobre ZedBoard.",
                "Programas para el PIC con entrada y salida, tablas de consulta, USART y conversión analógica-digital.",
              ],
              tags: ["VHDL", "ZedBoard", "PIC16F876A", "Ensamblador"],
              links: [
                { label: "Repositorio ZedBoard", href: "https://github.com/andrewyernau/zedboard" },
                { label: "Repositorio PIC y VHDL", href: "https://github.com/andrewyernau/assembly_exercises" },
              ],
            },
            {
              id: "wireless-network",
              title: "Red inalámbrica en La Costera",
              summary: "Diseño, junto a Álvaro Hernández, de una red de acceso a internet para una pedanía murciana de unos 400 habitantes.",
              details: [
                "Radioenlaces en las bandas de 2,4 y 5 GHz, adaptando cada zona a su necesidad y reduciendo el coste de instalación.",
                "Incluye la elección de materiales, el presupuesto y la comprobación de la normativa de PIRE.",
              ],
              tags: ["Radioenlaces", "2,4 GHz", "5 GHz", "PIRE"],
              links: [{ label: "Informe", href: `${REPORTS}/network%20area%20project` }],
            },
            {
              id: "ectf",
              title: "eCTF de MITRE",
              summary: "Participación en la edición de 2025 del Embedded Capture the Flag, una competición de seguridad en sistemas embebidos.",
              details: ["El repositorio público guarda las primeras pruebas del codificador, el decodificador y un simulador en Python."],
              tags: ["Embebidos", "Seguridad", "Python"],
              links: [{ label: "Repositorio", href: "https://github.com/andrewyernau/testeCTF" }],
            },
          ],
        },
        {
          title: "Otros",
          projects: [
            {
              id: "rust-api",
              title: "API backend en Rust",
              summary: "API con Axum que conectaba un frontend con una base de datos, integraba servicios externos y validaba usuarios registrados.",
              details: ["Pieza de integración entre la interfaz, la persistencia y las APIs de terceros."],
              tags: ["Rust", "Axum", "APIs"],
            },
            {
              id: "minecraft-plugins",
              title: "Plugins de Minecraft",
              summary: "Plugins en Java de temáticas distintas, construidos con las APIs y el ecosistema de extensiones de Minecraft.",
              details: ["LibreBuild integra WorldEdit para esquemas, comprueba zonas protegidas con WorldGuard y diferencia permisos de jugadores y administradores."],
              tags: ["Java", "WorldEdit", "WorldGuard"],
              links: [{ label: "LibreBuild", href: "https://github.com/andrewyernau/LibreBuild" }],
            },
          ],
        },
      ],
    },
    articles: {
      title: "Artículos",
      description: "Artículos y documentación técnica de André Yermak Naumenko.",
      articlesTitle: "Artículos",
      items: [
        {
          id: "coma-flotante-vectorizacion",
          title: "Coma flotante, matrices y por qué mi bucle en Rust era lento",
          date: "2026",
          summary: "Medí productos escalares y multiplicaciones de matrices en Rust y en NumPy. Lo que encontré dice más del orden de las operaciones y de la coma flotante que del lenguaje.",
          body: [
            { kind: "p", text: "En el trabajo uso Python y NumPy para casi todo lo que tiene que ver con datos, y cada vez escribo más herramientas en Rust. Daba por hecho que Rust, al ser compilado, ganaría a NumPy en cualquier cuenta numérica. Un artículo de Stefano Bosisio sobre multiplicar matrices en Rust para entrenar un modelo de lenguaje me hizo dudar, y quise comprobarlo en mi propio equipo." },
            { kind: "p", text: "Hice dos pruebas en un Ryzen 7 8745HS, una multiplicación de dos matrices de 1024 por 1024 y un producto escalar de dos vectores de un millón de elementos, siempre en f32. Cada tiempo es el mejor de varias repeticiones." },
            { kind: "h2", text: "Una matriz y dos bucles" },
            { kind: "p", text: "Empecé por lo que cualquiera escribiría con el libro de álgebra delante, tres bucles anidados en el orden i, j, k. Luego cambié de sitio los dos bucles de dentro, sin tocar nada más, y comparé con una librería de Rust y con NumPy." },
            {
              kind: "table",
              head: ["Versión", "Tiempo", "GFLOP/s"],
              numeric: [1, 2],
              rows: [
                ["Rust, tres bucles en orden i, j, k", "5043 ms", "0,4"],
                ["Rust, los mismos bucles en orden i, k, j", "68,5 ms", "31"],
                ["NumPy con el BLAS de referencia", "71,6 ms", "30"],
                ["Rust con el crate matrixmultiply", "15,9 ms", "135"],
                ["NumPy con OpenBLAS y un hilo", "15,4 ms", "140"],
                ["NumPy con OpenBLAS y 16 hilos", "2,5 ms", "866"],
              ],
            },
            { kind: "p", text: "Intercambiar dos bucles lo hizo 74 veces más rápido, y el resultado fue idéntico bit a bit. La diferencia está en cómo se recorre la memoria." },
            {
              kind: "comparison",
              label: "Cómo recorre la memoria cada orden de los bucles",
              caption: "Las matrices se guardan fila tras fila. El primer orden lee B por columnas, el segundo lo lee todo por filas.",
              columns: [
                { title: "Orden i, j, k", items: ["Cada paso del bucle de dentro baja una fila en B", "Entre una lectura y la siguiente hay 4 KB de distancia", "Casi cada lectura tiene que ir más allá de la caché", "Una sola suma acumulada que el compilador no puede repartir"] },
                { title: "Orden i, k, j", items: ["El bucle de dentro avanza por una fila de B y una de C", "Las lecturas son contiguas y la caché las aprovecha", "Cada elemento de C se actualiza por separado", "El compilador lo traduce a instrucciones que hacen varios a la vez"] },
              ],
            },
            { kind: "p", text: "Con el bucle bien ordenado, Rust empata con el BLAS de referencia que traía el NumPy de mi distribución, que hace básicamente lo mismo. Una librería seria multiplica por bloques del tamaño de la caché y con núcleos escritos a mano, y eso son otras cuatro veces. matrixmultiply y OpenBLAS con un hilo quedan prácticamente igual. La ventaja final de NumPy viene de que OpenBLAS usa los 16 hilos del procesador sin pedírselo, algo que en Rust habría que añadir con Rayon o con una librería que ya lo haga." },
            { kind: "h2", text: "Un producto escalar que no se deja acelerar" },
            { kind: "p", text: "En el producto escalar no hay bucles que intercambiar. Es una sola suma que recorre los dos vectores, y aquí Rust se quedó en el ritmo de un número cada vez. Para entender por qué tuve que bajar a cómo se guarda un número decimal." },
            { kind: "h2", text: "Qué es un número en coma flotante" },
            { kind: "p", text: "Un f32 ocupa 32 bits repartidos en tres campos, según el estándar IEEE 754. El primero es el signo, 0 para positivo y 1 para negativo. Los ocho siguientes son el exponente, guardado con un sesgo de 127 para que también pueda ser negativo. Los 23 últimos son la mantisa, las cifras del número en binario, con un 1 delante que no se guarda porque siempre está ahí. El valor sale de multiplicar el signo, 1 coma la mantisa, y 2 elevado al exponente menos 127." },
            {
              kind: "bits",
              label: "Los tres campos de un f32, con dos ejemplos",
              caption: "El −6,25 cabe exacto en binario. El 0,1 no, porque en base dos es periódico, y se guarda el f32 más cercano, que es 0,100000001490116.",
              rows: [
                {
                  title: "−6,25",
                  fields: [
                    { name: "Signo, 1 bit", bits: "1", meaning: "Negativo" },
                    { name: "Exponente, 8 bits", bits: "10000001", meaning: "129 − 127 = 2" },
                    { name: "Mantisa, 23 bits", bits: "10010000000000000000000", meaning: "1,5625, y 1,5625 × 2² = 6,25" },
                  ],
                },
                {
                  title: "0,1",
                  fields: [
                    { name: "Signo, 1 bit", bits: "0", meaning: "Positivo" },
                    { name: "Exponente, 8 bits", bits: "01111011", meaning: "123 − 127 = −4" },
                    { name: "Mantisa, 23 bits", bits: "10011001100110011001101", meaning: "1,6000000238, por 2⁻⁴" },
                  ],
                },
              ],
            },
            { kind: "p", text: "Como casi ningún decimal cabe exacto, cada suma redondea su resultado al número representable más cercano, y eso hace que el orden importe. En f64, sumar primero 0,1 y 0,2 y después 0,3 da 0,6000000000000001, y sumar 0,1 al resultado de 0,2 más 0,3 da 0,6. En coma flotante la suma no es asociativa." },
            { kind: "h2", text: "Por qué Rust no vectoriza la suma" },
            { kind: "p", text: "Los procesadores tienen instrucciones SIMD que operan con varios números a la vez. En un registro de 128 bits caben 4 f32, con AVX2 caben 8 y con AVX-512 caben 16. Para usarlas en un producto escalar hay que llevar varias sumas parciales a la vez y juntarlas al final, y eso cambia el orden de las sumas." },
            {
              kind: "comparison",
              label: "Orden de la suma con un acumulador y con dieciséis",
              caption: "El mismo producto escalar sumado en dos órdenes. El segundo hace dieciséis sumas por instrucción, pero redondea en otro orden.",
              columns: [
                { title: "Un acumulador, en orden", items: ["s += a[0] × b[0]", "s += a[1] × b[1]", "s += a[2] × b[2]", "Y así hasta el final, cada suma esperando a la anterior"] },
                { title: "Dieciséis acumuladores", items: ["s0 += a[0] × b[0] hasta s15 += a[15] × b[15], en una instrucción", "s0 += a[16] × b[16] hasta s15 += a[31] × b[31], en la siguiente", "Y así hasta el final, de dieciséis en dieciséis", "Al final, s0 + s1 + … + s15"] },
              ],
            },
            { kind: "p", text: "Rust garantiza el resultado del orden que escribí, así que no reordena la suma por su cuenta. En C existe -ffast-math para darle permiso, pero Rust estable no tiene un equivalente. Mirando el ensamblador lo confirmé, porque el bucle normal sale con addss y mulss, que trabajan con un solo número. Escribirlo con iteradores no cambia nada." },
            {
              kind: "code",
              text: `fn dot(a: &[f32], b: &[f32]) -> f32 {
    let mut sum = 0.0;
    for i in 0..a.len() {
        sum += a[i] * b[i];
    }
    sum
}`,
            },
            { kind: "p", text: "Hay dos frenos más. Por defecto se compila para el x86-64 más básico, que solo garantiza SSE2, y tampoco se junta la multiplicación con la suma en una instrucción FMA, porque eso también cambia el redondeo. La solución es hacer yo el cambio de orden. Con dieciséis acumuladores el compilador ve operaciones independientes y las empaqueta en addps y mulps." },
            {
              kind: "code",
              text: `fn dot_lanes(a: &[f32], b: &[f32]) -> f32 {
    let mut acc = [0.0f32; 16];
    let (chunks_a, chunks_b) = (a.chunks_exact(16), b.chunks_exact(16));
    let tail: f32 = chunks_a.remainder().iter()
        .zip(chunks_b.remainder())
        .map(|(x, y)| x * y)
        .sum();
    for (ca, cb) in chunks_a.zip(chunks_b) {
        for lane in 0..16 {
            acc[lane] += ca[lane] * cb[lane];
        }
    }
    acc.iter().sum::<f32>() + tail
}`,
            },
            {
              kind: "table",
              head: ["Versión", "Tiempo", "Resultado"],
              numeric: [1, 2],
              rows: [
                ["Python, bucle", "28,1 ms", "442898,02"],
                ["NumPy con el BLAS de referencia", "0,638 ms", "442770,56"],
                ["Rust, bucle o iteradores", "0,637 ms", "442770,56"],
                ["Rust, 16 acumuladores", "0,062 ms", "442898,72"],
                ["Rust, 16 acumuladores y target-cpu=native", "0,064 ms", "442898,72"],
                ["NumPy con OpenBLAS", "0,068 ms", "442898,97"],
              ],
            },
            { kind: "p", text: "Los dieciséis acumuladores lo hicieron diez veces más rápido y pusieron a Rust a la altura de OpenBLAS. Compilar para mi procesador con target-cpu=native hizo que la función usara registros de AVX-512, pero en este tamaño apenas se notó, porque el límite pasa a ser traer los datos desde la caché." },
            { kind: "p", text: "Lo que más me llamó la atención fue la columna del resultado. El valor exacto, calculado en f64, es 442898,02. El bucle en orden se desvía 127, y los dieciséis acumuladores se quedan a menos de una unidad. Sumar de uno en uno acumula el error en un único número que no para de crecer, mientras que repartir la suma en varios parciales lo mantiene más pequeño." },
            { kind: "h2", text: "El NumPy que tenía instalado" },
            { kind: "p", text: "Las dos tablas tienen una fila que me sorprendió. NumPy no hace las cuentas en Python, se las pasa a una librería compilada de álgebra lineal, BLAS. MATLAB hace lo mismo con la MKL de Intel. Pero NumPy es tan rápido como el BLAS que tenga debajo, y el paquete de mi distribución traía el BLAS de referencia, que no está optimizado. Empataba con un bucle sencillo en Rust. El NumPy instalado con pip trae OpenBLAS y fue entre cuatro y diez veces más rápido con un hilo, y casi treinta veces con todos." },
            { kind: "h2", text: "Lo que me llevo" },
            { kind: "p", text: "Rust no regala la velocidad, pero tampoco la esconde. El compilador hace exactamente lo que escribí, y eso es bueno para que un cálculo dé siempre lo mismo y malo si no sé dónde mirar. Antes de pensar en SIMD a mano conviene mirar cómo recorro la memoria, porque cambiar dos bucles de sitio dio 74 veces más velocidad sin tocar un solo bit del resultado." },
            { kind: "p", text: "Reordenar una suma es una decisión sobre la precisión, no solo sobre la velocidad. En mi prueba la suma repartida fue más rápida y además más exacta, pero es una decisión que en Rust tengo que tomar yo, y me parece bien que sea así." },
            { kind: "p", text: "Y para trabajo serio con matrices no compensa escribir el núcleo. En Rust usaría matrixmultiply, faer o ndarray con BLAS, y Rayon para repartir entre núcleos. En Python, lo primero que haría ahora es comprobar qué BLAS tiene mi NumPy." },
          ],
          links: [
            { label: "El artículo de Stefano Bosisio que me sirvió de punto de partida", href: "https://towardsdatascience.com/writing-llms-in-rust-looking-for-an-efficient-matrix-multiplication-e9539b0cb9d3/" },
          ],
        },
        {
          id: "vetflow",
          title: "Por qué escribí vetflow",
          date: "2026",
          summary: "Un orquestador de tareas en Rust con API de Python que se importa como una librería. Nace de trabajar con Airflow y de querer algo más sencillo, más claro y más seguro.",
          body: [
            { kind: "p", text: "En el trabajo monto pipelines de datos con Airflow, y con el tiempo me quedó una sensación incómoda. Para algo tan simple como descargar unos datos, procesarlos en dos ramas en paralelo y cargar el resultado hacía falta desplegar y mantener una plataforma entera." },
            { kind: "h2", text: "Lo que no me convencía de Airflow" },
            {
              kind: "comparison",
              label: "Lo que hay que tener en marcha con Airflow y con vetflow",
              caption: "Lo necesario para que un pipeline corra cada mañana.",
              columns: [
                { title: "Airflow", items: ["Planificador", "Servidor web", "Base de datos de metadatos", "Workers y, según el ejecutor, un broker", "Los DAG, en una carpeta que el planificador relee sin parar"] },
                { title: "vetflow", items: ["Tu programa, que importa vetflow", "Un archivo SQLite por usuario", "Si hay horarios, un demonio que es tu mismo programa"] },
              ],
            },
            { kind: "p", text: "Lo pesado no era solo la infraestructura. El código de un DAG se ejecuta cada vez que el planificador lee el archivo, así que cualquier llamada fuera de una tarea se repite sin que nadie la haya pedido. Los datos entre tareas viajan por XCom, se recuperan escribiendo como texto el nombre de la tarea que los produjo y solo están pensados para valores pequeños. Y la fecha lógica de una ejecución no coincide con el momento en que corre, algo que hay que explicar a cada persona nueva que entra en el proyecto." },
            { kind: "p", text: "Nada de eso es un error de Airflow. Son decisiones de una herramienta pensada para equipos grandes y clústeres. Pero para la mayoría de los pipelines que he escrito era demasiado, y probar uno en local costaba más que escribirlo." },
            { kind: "h2", text: "Una librería, no una plataforma" },
            { kind: "p", text: "vetflow va por el camino contrario. Se importa como DuckDB o Polars, las tareas son funciones normales y todo el estado vive en un único archivo SQLite. Un parámetro que se llama igual que otra tarea recibe su salida, de modo que las dependencias se leen en la propia firma de la función." },
            {
              kind: "code",
              text: `import vetflow as vf

@vf.task(cache=True, retries=3, retry_delay=5)
def extract(source: str) -> list[float]:
    return download(source)  # lenta y a veces falla

@vf.task
def total(extract: list[float]) -> float:
    return sum(extract)

flow = vf.Flow("etl", [extract, total])
flow.schedule("0 7 * * *", tz="Europe/Madrid", params={"source": "sensors.csv"})
vf.serve([flow])`,
            },
            { kind: "p", text: "Con eso ya hay un pipeline que guarda en caché la descarga, la reintenta con una espera cada vez mayor cuando la fuente falla y corre cada mañana a las siete, hora de Madrid. Si el proceso muere a mitad, continúa donde se quedó sin repetir lo que ya estaba hecho. Desde cualquier carpeta, vetflow runs y vetflow show enseñan qué ha pasado, igual que docker ps enseña los contenedores." },
            { kind: "h2", text: "Cómo pasan los datos de una tarea a otra" },
            { kind: "p", text: "Las tareas no se hablan entre sí. El motor, escrito en Rust, es el único que toca el almacén, y Python solo declara las tareas y ejecuta sus cuerpos. Cada cambio de estado se confirma en el almacén antes de dar el siguiente paso." },
            {
              kind: "sequence",
              label: "Mensajes entre tu código, el motor y el almacén durante una ejecución",
              caption: "Cada salida se guarda antes de que empiece la tarea que la necesita. Por eso una ejecución interrumpida sabe exactamente qué tenía terminado.",
              lanes: ["Tu código", "Motor en Rust", "Almacén SQLite"],
              steps: [
                { from: 1, to: 2, text: "Reserva la ejecución y renueva la reserva mientras trabaja" },
                { from: 2, to: 1, text: "Peticiones pendientes de pausar, cancelar o reintentar" },
                { from: 1, to: 2, text: "extract pasa a running" },
                { from: 1, to: 0, text: "Llama a extract(source)" },
                { from: 0, to: 1, text: "Devuelve la lista, o una excepción" },
                { from: 1, to: 1, text: "Quita de la salida cualquier secreto" },
                { from: 1, to: 2, text: "Guarda la salida y done en la misma transacción" },
                { from: 1, to: 0, text: "Llama a total con esa salida como extract" },
              ],
            },
            { kind: "p", text: "El historial de cada tarea es una lista de transiciones a la que solo se añade, y su estado actual es la última. Gracias a eso la línea de comandos enseña tiempos, estados anteriores y errores sin preguntar al proceso que ejecuta. Pausar, cancelar o reintentar desde la terminal tampoco cambia el estado directamente. Deja una petición en el almacén que la ejecución aplica en su siguiente vuelta, y funciona igual con un script que con el demonio." },
            { kind: "h2", text: "Intentos, esperas y caídas" },
            {
              kind: "timeline",
              label: "Una tarea que falla dos veces y otra cuyo proceso muere",
              caption: "Un fallo gasta un intento y la espera se duplica cada vez. Una caída no gasta ninguno, y la tarea vuelve a empezar cuando caduca la reserva.",
              rows: [
                {
                  title: "Una API que responde 429, con retries=3 y retry_delay=5",
                  segments: [
                    { kind: "fail", text: "Intento 1, 429", size: 2 },
                    { kind: "wait", text: "5 s", size: 2 },
                    { kind: "fail", text: "Intento 2, 429", size: 2 },
                    { kind: "wait", text: "10 s", size: 4 },
                    { kind: "done", text: "Intento 3", size: 2 },
                  ],
                },
                {
                  title: "Un proceso matado con SIGKILL a mitad de tarea",
                  segments: [
                    { kind: "run", text: "Intento en curso", size: 3 },
                    { kind: "wait", text: "La reserva caduca, 27 s", size: 6 },
                    { kind: "done", text: "La retoma el demonio", size: 3 },
                  ],
                },
              ],
            },
            { kind: "p", text: "Un fallo es un intento que salió mal. Cada tarea dice cuántos intentos más merece y cuánto esperar entre uno y otro, y la espera se duplica con cada fallo hasta un límite. Mientras una tarea espera, el resto de la ejecución sigue. Si se queda sin intentos pasa a failed, las tareas que dependen de ella quedan en skipped y las ramas que no la necesitan terminan su trabajo." },
            { kind: "p", text: "Una caída es otra cosa. El proceso que lleva una ejecución la reserva en el almacén y renueva esa reserva cada diez segundos. Si muere, la reserva caduca a los treinta y otro proceso, normalmente el demonio, la retoma. Lo terminado conserva su salida, lo que estaba en marcha empieza de nuevo y el intento interrumpido no cuenta como fallo. En una prueba con datos reales maté el proceso mientras esperaba la respuesta de un modelo de lenguaje, y el demonio retomó la ejecución 27 segundos después sin que nadie tocara nada." },
            { kind: "h2", text: "Seguridad desde el principio" },
            { kind: "p", text: "Casi todos los pipelines necesitan alguna clave. vetflow tiene un tipo Secret que nunca llega al almacén. Cada tarea declara de dónde sale cada secreto, una variable de entorno o un archivo, y el valor se lee al empezar cada intento y se borra de memoria al terminar. Si una excepción o una salida lo citan, se sustituye por [redacted] antes de guardarse, y la clave de la caché usa la fuente y la versión del secreto, nunca su valor." },
            { kind: "p", text: "Hay más diseñado que todavía no está hecho, como cifrar el contenido con una clave por ejecución o etiquetar datos para que no salgan de donde pueden estar. Prefiero contarlo así que prometer un aislamiento que el código aún no da." },
            { kind: "h2", text: "Cualquier programa como tarea" },
            { kind: "p", text: "No todo lo que quiero orquestar está escrito en Python o en Rust. Hay scripts de shell, herramientas de Node y programas que ya existen y que no voy a reescribir. Para ellos está el runner process, que arranca el programa como una tarea más, con sus reintentos, su caché y sus logs." },
            { kind: "p", text: "Lanzar un proceso es fácil. Lo difícil es pasarle secretos sin que acaben en el entorno, en los argumentos o en un archivo temporal, y saber que quien responde es de verdad el programa que se lanzó. Por eso el programa arranca con el entorno vacío, en una carpeta propia que se borra al terminar, y habla con vetflow por un socket que solo él hereda, el descriptor 3." },
            {
              kind: "sequence",
              label: "El handshake entre el motor y un programa lanzado como tarea",
              caption: "Hasta que el handshake termina no viaja nada que importe. Un token de otro intento, otra clave o una versión del protocolo que no se entiende cierran el socket sin respuesta.",
              lanes: ["Motor en Rust", "Programa"],
              steps: [
                { from: 0, to: 1, text: "Clave pública de la ejecución y un token que solo vale para este intento" },
                { from: 1, to: 0, text: "hello cifrado con Noise IK, con el token y las versiones que entiende" },
                { from: 0, to: 0, text: "Comprueba el token y elige una versión común" },
                { from: 0, to: 1, text: "welcome con la versión elegida" },
                { from: 0, to: 1, text: "Entradas, parámetros y secretos, ya cifrados" },
                { from: 1, to: 0, text: "Líneas de log y, al final, la salida o un error" },
              ],
            },
            { kind: "p", text: "El handshake es Noise IK, el mismo patrón que usa WireGuard, a través de la librería snow. En un socket local lo que aporta no es tanto esconder los datos como autenticar al programa, atar el canal a un intento concreto y acordar la versión del protocolo antes de mandar nada. Si el handshake falla o tarda más de cinco segundos, la tarea falla sin reintentos, porque otro intento fallaría igual." },
            { kind: "p", text: "La mayoría de programas no van a hablar este protocolo, y no deberían tener que hacerlo. vetflow shim lo hace por ellos. Abre el canal, ejecuta el programa y le pasa un JSON por la entrada estándar. Lo que imprime en la salida estándar es el resultado de la tarea, y lo que escribe en stderr va a su log, que vetflow logs enseña separado por intentos." },
            { kind: "h2", text: "Flujos sin escribir un programa" },
            { kind: "p", text: "Hay flujos que no son más que unos cuantos comandos seguidos, como una copia de seguridad cada noche. Para eso basta un manifiesto TOML, y vetflow serve ejecuta todos los de una carpeta con el mismo almacén, los mismos reintentos y la misma recuperación que cualquier otro flujo." },
            {
              kind: "code",
              text: `[[schedule]]
cron = "0 3 * * *"
tz = "Europe/Madrid"

[[task]]
name = "dump"
cmd = ["pg_dump", "--file", "db.sql", "app"]
retries = 2
timeout = "30m"

[[task]]
name = "upload"
cmd = ["./upload.sh", "db.sql"]
after = ["dump"]`,
            },
            { kind: "p", text: "Antes de arrancar lee todos los manifiestos y, si algo está mal, dice en qué archivo y en qué línea. Con esto los cron sueltos de un servidor pasan a tener historial, reintentos y logs por intento, sin escribir una línea de Python ni de Rust." },
            { kind: "h2", text: "Hecho por capas" },
            { kind: "p", text: "El núcleo está hecho por capas, y cada una funciona sin las de encima. El grafo ordena las tareas, el ejecutor las lanza sobre tokio con límites de concurrencia, reintentos y tiempos máximos, el almacén lo guarda todo y el planificador añade los horarios. Encima van los bindings de Python y la línea de comandos." },
            { kind: "p", text: "Rust no es solo el motor que hay detrás de Python, también es una API completa. Los dos lenguajes comparten el mismo almacén, así que un flujo escrito en Python y otro en Rust se vigilan desde la misma terminal." },
            { kind: "h2", text: "Lo que viene" },
            { kind: "p", text: "El siguiente paso grande son los verificadores. Una tarea podrá terminar y aun así no darse por buena hasta pasar un esquema, una comprobación, un juez basado en un modelo de lenguaje o la revisión de una persona, con políticas para reintentar, reparar, escalar o abortar. Después llegarán los presupuestos de tokens, coste y tiempo para las tareas con agentes." },
          ],
          links: [
            { label: "Código en GitHub", href: "https://github.com/ptylabs/vetflow" },
            { label: "Documentación", href: "https://ptylabs.github.io/vetflow" },
          ],
        },
        {
          id: "estilometria-ajedrez",
          title: "¿Deja huella una persona cuando juega al ajedrez?",
          date: "2026",
          summary: "Resumen de mi Trabajo de Fin de Grado sobre estilometría a partir de imágenes del tablero y tiempos de decisión, sin motor de ajedrez.",
          body: [
            { kind: "p", text: "Mi Trabajo de Fin de Grado, «Sistema de caracterización de estilometría en ajedrez basado en aprendizaje automático e imágenes compuestas», no plantea otro motor ni busca la mejor jugada. Se pregunta algo más concreto, si una persona deja una huella reconocible cuando juega." },
            { kind: "h2", text: "Planteamiento" },
            { kind: "p", text: "El trabajo usa partidas de Lichess y tiene una restricción principal, que es no usar Stockfish ni evaluaciones de motor como señal de entrada. El sistema solo ve lo que se observa directamente en la partida, en forma de imágenes del tablero y mapas de tiempo de decisión." },
            { kind: "p", text: "Con eso se entrena una red siamesa con aprendizaje métrico y pérdida triplete, que produce embeddings de partidas para comparar la similitud entre jugadores." },
            { kind: "h2", text: "Sistema" },
            { kind: "p", text: "El pipeline cubre la extracción y el filtrado de partidas, la generación de imágenes, la normalización de la perspectiva del tablero, el entrenamiento y una inferencia basada en banco de memoria. Ese banco conserva varias partidas por jugador en vez de reducirlo todo a un promedio, lo que permite recuperar ejemplos cercanos y estudiar las confusiones del modelo." },
            { kind: "h2", text: "Resultados" },
            { kind: "p", text: "Los resultados son modestos, pero muestran señal." },
            {
              kind: "table",
              head: ["Evaluación", "Resultado", "Referencia"],
              numeric: [1],
              rows: [
                ["Identificación con 10 jugadores", "Top-5 de 79,75 % a 82,25 %", "50 % en Top-5 al azar"],
                ["Identificación con 200 jugadores", "Top-1 de 2,05 %", "0,5 % en Top-1 al azar"],
                ["Elo en crudo", "MAE de 329,0", "Predicciones comprimidas al centro"],
                ["Elo calibrado", "MAE de 260,6", "Calibración lineal out-of-fold"],
                ["Elo con 20 partidas", "MAE de unos 224", "Mejor método calibrado"],
              ],
            },
            { kind: "p", text: "Al ampliar a 200 jugadores la identificación exacta cae mucho, como era de esperar, aunque se queda unas cuatro veces por encima del azar. El modelo no se entrenó para estimar el Elo, pero el embedding contiene información sobre el nivel." },
            { kind: "h2", text: "Conclusión" },
            { kind: "p", text: "El sistema no es un identificador robusto de autoría ni pretende competir con métodos basados en motores. Sí es una primera implementación completa de un enfoque visual y temporal para comparar el comportamiento de los jugadores." },
            { kind: "p", text: "Lo más valioso ha sido comprobar que hay señal aprovechable y entender mejor la dificultad del problema, porque estilo, nivel, color, fase de la partida, reloj y repertorio aparecen mezclados. Separar esos factores queda como trabajo futuro." },
          ],
          links: [{ label: "Código en GitHub", href: "https://github.com/andrewyernau/tfe_chess_stylometry" }],
        },
      ],
      reportsTitle: "Informes técnicos",
      reportsIntro: "Entregas de la carrera, con su código fuente en LaTeX.",
      reportLink: "Ver fuente",
      reports: [
        { title: "Diseño de redes inalámbricas en La Costera", summary: "Radioenlaces, materiales, presupuesto y normativa de PIRE para dar acceso a internet a una pedanía.", authors: "André Yermak y Álvaro Hernández", href: `${REPORTS}/network%20area%20project` },
        { title: "Fundamentos de la radiocomunicación", summary: "Número máximo de paredes frente a distancia para mantener 54 Mbps en 802.11g, con el modelo path-loss y el balance de potencia.", authors: "André Yermak y Álvaro Hernández", href: `${REPORTS}/radiocom%20ej1` },
        { title: "Técnicas de acceso múltiple", summary: "Caudal medio en ALOHA ranurado con M estaciones y su límite cuando las estaciones tienden a infinito.", authors: "André Yermak y Álvaro Hernández", href: `${REPORTS}/aloha%20ej2` },
        { title: "Optimizar un FSA", summary: "Efecto de la longitud de trama en el rendimiento de Frame Slotted ALOHA, modelado como cadena de Markov.", authors: "Álvaro Hernández y André Yermak", href: `${REPORTS}/ModSim%20FSA` },
      ],
    },
    contact: {
      title: "Contacto",
      description: "Correo, GitHub y formulario de contacto de André Yermak Naumenko.",
      intro: "Para oportunidades, colaboraciones o una conversación técnica, escríbeme directamente o usa el formulario.",
      channels: { email: "Correo", github: "GitHub", linkedin: "LinkedIn", location: "Ubicación", locationValue: "Murcia, España" },
      formTitle: "Formulario",
      name: "Nombre",
      email: "Correo",
      message: "Mensaje",
      messageHint: "Entre 10 y 5000 caracteres.",
      submit: "Enviar mensaje",
      sending: "Enviando…",
      sentTitle: "Mensaje recibido",
      sentText: "Gracias. Te responderé tan pronto como pueda.",
      sendAnother: "Escribir otro mensaje",
      errors: {
        name: "Escribe tu nombre, entre 2 y 100 caracteres.",
        email: "Escribe un correo válido para poder responderte.",
        message: "El mensaje debe tener entre 10 y 5000 caracteres.",
      },
      limited: "Se han enviado demasiados mensajes desde tu conexión. Inténtalo dentro de una hora o escríbeme al correo de arriba.",
      failure: "No se pudo enviar el mensaje. Tu texto sigue aquí, así que puedes intentarlo de nuevo en unos minutos o escribirme al correo de arriba.",
    },
  },
  en: {
    ui: {
      nav: { home: "Home", cv: "Résumé", projects: "Projects", articles: "Articles", contact: "Contact" },
      navLabel: "Sections",
      otherLocale: "Español",
      otherLocaleLabel: "Leer en español",
      skip: "Skip to content",
      previous: "Previous",
      next: "Next",
      footer: "No third-party trackers.",
      backToProjects: "All projects",
      backToArticles: "All articles",
      notFoundTitle: "Page not found",
      notFoundText: "That address does not exist on this site.",
      notFoundLink: "Back to home",
      errorTitle: "Something went wrong",
      errorText: "The fault is mine. Please try again in a few minutes.",
    },
    home: {
      description: "Telematics engineer and data engineer in Murcia, Spain. Real-time data, self-run infrastructure, telecommunications and hardware.",
      lede: "Telematics engineer. I work as a data engineer at Setenova and have run my own infrastructure since 2020.",
      paragraphs: [
        "I studied at the Polytechnic University of Cartagena. I have worked on a computer-vision platform for security and on smart-city projects, with many on-premise solutions.",
        "Outside work I run my own services on Linux, including two SaaS products. That is where I have learned most of what I know about keeping a system up, partly because it has broken on me more than once.",
        "I like automating what repeats and learning quickly what I don't know yet.",
      ],
      areasTitle: "What I work on",
      areas: [
        { label: "Data", value: "Real-time flows with Kafka, PostgreSQL and S3 behind FastAPI. Airflow pipelines, medallion architecture and time-series techniques to age data." },
        { label: "Infrastructure", value: "Linux, Docker, HAProxy, OpenTofu and Prometheus. On-premise and cloud deployments, validated against an SLA and measurable objectives." },
        { label: "Telecommunications", value: "What my degree covered on signals, radio links and propagation, multiple-access techniques, and networking with TCP/IP, MPLS and OSPF." },
        { label: "Hardware", value: "Digital design in VHDL on ZedBoard, assembly for the PIC16F876A, and embedded systems in MITRE's eCTF." },
        { label: "Software", value: "Python, Rust, TypeScript, Java, C and SQL. Developer tools, backend work and machine-learning experiments." },
      ],
    },
    cv: {
      title: "Résumé",
      description: "Experience, education and skills of André Yermak Naumenko.",
      pdf: "Download as PDF",
      experienceTitle: "Experience",
      experience: [
        {
          when: "May 2026 to now",
          title: "Data Engineer",
          where: "Setenova",
          points: [
            "Computer-vision platform with more than 20 simultaneous cameras and 100 to 200 frames per second of real-time metadata, moved through Kafka into PostgreSQL and S3 behind a FastAPI service.",
            "Defined the system SLA, turned it into measurable objectives and use them to validate each deployment.",
            "Data lifecycle on a medallion architecture, using time-series techniques to age raw data.",
            "Deployed the same platform on-premise and in the cloud, in very different environments.",
            "Airflow pipelines for public smart-city APIs. Versioning, releases and CI with GitHub Actions.",
          ],
        },
        {
          when: "Oct. 2025 to May 2026",
          title: "Data Engineering Intern",
          where: "Setenova",
          points: [
            "Integrated and processed heterogeneous sources, analysed real-time protocol data and visualised traffic data.",
            "Video streaming over RTSP with MediaMTX, detection with models such as YOLO and RF-DETR, messaging with Kafka, and all of that information visualised at business level in the frontend.",
          ],
        },
      ],
      infrastructureTitle: "Own infrastructure",
      infrastructure: [
        {
          when: "2020 to now",
          title: "Self-hosted services on Linux",
          where: "Domains, SaaS products and sites I run myself",
          points: [
            "Several domains and two products of my own, Kubo for game-server hosting and Nutria for nutrition and training.",
            "Docker, HAProxy, Prometheus, OpenTofu, DNS, mail and Let's Encrypt certificates.",
            "Two real outages, both recovered. One was a broken Node dependency and the other a full game-hosting panel that I restored from backups. I found the cause and changed the process each time.",
          ],
        },
      ],
      educationTitle: "Education",
      education: [
        { when: "2021 to 2026", title: "BSc in Telematics Engineering", where: "Polytechnic University of Cartagena. Exchanges in Dublin and Malta.", text: "Bachelor's thesis on chess stylometry, graded 10/10 and proposed for honours." },
        { when: "2018 to 2024", title: "Professional Music Conservatory" },
      ],
      eventsTitle: "Events and recognition",
      events: [
        { when: "2026", title: "Second place, Retos UPCT", text: "SmartEcoRutas category, with a heuristic route-optimisation algorithm." },
        { when: "Apr. 2025", title: "MITRE eCTF", text: "Embedded Capture the Flag, participant." },
        { when: "Oct. 2024", title: "Talent4Cyber", text: "Cybersecurity event, participant." },
      ],
      skillsTitle: "Skills",
      skills: [
        { label: "Languages", value: "Python, Rust, Java, TypeScript, SQL, C, C#" },
        { label: "Data", value: "Kafka, PostgreSQL, S3, Airflow, FastAPI, Pandas, NumPy" },
        { label: "Infrastructure", value: "Linux, Docker, HAProxy, OpenTofu, Ansible, GitHub Actions" },
        { label: "Observability", value: "Prometheus, SLA and SLO definition" },
        { label: "Networking", value: "TCP/IP, DNS, load balancing, TLS and SSH, SMTP, SNMP, MPLS, OSPF, VLAN, RTSP" },
        { label: "Signals and radio", value: "Radio links, propagation models, link budgets, multiple access" },
        { label: "Hardware", value: "VHDL, testbench simulation, ZedBoard, PIC assembly" },
        { label: "AI tools", value: "Claude Code, GitHub Copilot" },
      ],
      languagesTitle: "Languages",
      languages: [
        { label: "Spanish", value: "Native" },
        { label: "Russian", value: "Native" },
        { label: "English", value: "C1 (Cambridge)" },
        { label: "Ukrainian", value: "Basic" },
      ],
      otherTitle: "Other activities",
      other: [
        { when: "Sept. 2025 to now", title: "Co-founder of the Gambito de Puente Tocinos youth association", text: "Organising activities and events, and group chess classes." },
        { when: "June 2024 to Jan. 2026", title: "Extracurricular chess and music classes", text: "Planning, communication and personalised teaching." },
      ],
    },
    projects: {
      title: "Projects",
      description: "Own products, tools, research, and telecommunications and hardware work.",
      groups: [
        {
          title: "Own products",
          projects: [
            {
              id: "kubo",
              title: "Kubo",
              summary: "Hosting for Minecraft Java and Bedrock servers, with cross-play between them, and PostgreSQL, Redis and MongoDB databases.",
              details: [
                "A storefront and provisioning bridge between Stripe and the game panel. Customers see exact, fixed resources, and the server is created once payment is confirmed.",
                "Backend with Bun, Hono and Drizzle, and a React frontend in English and Spanish.",
                "I run it on my own infrastructure, with private monitoring and backups with a restore drill.",
              ],
              tags: ["Bun", "Hono", "PostgreSQL", "React", "Stripe"],
              links: [{ label: "kubo.csmak.com", href: "https://kubo.csmak.com" }],
            },
            {
              id: "nutria",
              title: "Nutria",
              summary: "Evidence-based weekly nutrition and training planning that learns from real data from a watch, a scale and a log.",
              details: [
                "Every week it produces a meal plan with a shopping list, a nutrition breakdown, a training plan, a progress report and a log sheet to fill in.",
                "It draws on USDA FoodData Central composition data, the Mercadona catalogue and more than 45 papers and guidelines with verified DOIs.",
              ],
              tags: ["Python", "Docker", "PDF"],
              links: [{ label: "nutria.csmak.com", href: "https://nutria.csmak.com" }],
            },
          ],
        },
        {
          title: "Infrastructure",
          projects: [
            {
              id: "selfhosting",
              title: "Self-hosting and Linux",
              summary: "My own server with Docker services, behind an edge VPS and a WireGuard tunnel. This site runs on it.",
              details: [
                "An ongoing practice of deployment, server administration and networking on real services.",
                "It runs my products and sites, such as CSMak, Kubo and Nutria, and sites for others, such as Kebab Oriental and the Gambito youth association.",
              ],
              tags: ["Linux", "Docker", "Caddy", "HAProxy", "WireGuard", "Tailscale", "restic"],
              links: [
                { label: "csmak.com", href: "https://csmak.com" },
                { label: "kebab-oriental.com", href: "https://kebab-oriental.com" },
                { label: "ajgambitopt.com", href: "https://ajgambitopt.com" },
              ],
              diagram: {
                label: "Diagram of the self-hosted system",
                caption: "All public traffic enters through the VPS and reaches the server over the tunnel, with no ports open on its network. Private services are only reachable over Tailscale.",
                internet: { label: "Internet", value: "Visitors, players and mail" },
                edge: { label: "Edge VPS", value: "HAProxy and mc-router. Limits connections per IP and hides the server." },
                devices: { label: "My devices", value: "Phone and computers" },
                publicLink: "HTTPS, games and mail",
                tunnelLink: "WireGuard tunnel",
                privateLink: "Tailscale",
                server: { label: "Server", value: "Linux and Docker containers" },
                throughProxy: "Web",
                proxy: { label: "Caddy", value: "Certificates and reverse proxy" },
                direct: "Straight through the tunnel",
                privateOnly: "Tailscale only",
                proxied: [
                  { title: "Public", linked: true, items: [
                  { name: "CSMak", address: "csmak.com" },
                  { name: "Kubo", address: "kubo.csmak.com" },
                  { name: "Nutria", address: "nutria.csmak.com" },
                  { name: "Kebab Oriental", address: "kebab-oriental.com" },
                  { name: "AJ Gambito", address: "ajgambitopt.com" },
                  { name: "Portfolio", address: "yernau.com" },
                  { name: "OTracker", address: "tracker.yernau.com" },
                ] },
                  { title: "Tools", items: [
                    { name: "Game panel", address: "panel.kubo.csmak.com" },
                    { name: "Webmail", address: "webmail.csmak.com" },
                    { name: "Notes", address: "notes.yernau.com" },
                  ] },
                ],
                unproxied: [
                  { title: "Games", items: [{ name: "Wings" }, { name: "Docker game servers" }] },
                  { title: "Mail", items: [{ name: "Stalwart" }] },
                ],
                restricted: [
                  { title: "Personal", items: [{ name: "Password manager" }, { name: "Sync" }, { name: "SSH" }] },
                ],
                backup: "Daily backup encrypted with restic to the VPS, in append-only mode.",
              },
            },
          ],
        },
        {
          title: "Tools",
          projects: [
            {
              id: "vetflow",
              title: "vetflow",
              summary: "Durable task orchestration for Rust and Python that you import as a library, with no server and all its state in one SQLite file.",
              details: [
                "It comes from maintaining pipelines in Airflow and wanting the same without deploying a platform. Tasks are plain functions, and a dozen lines are enough for a pipeline with caching, retries, a schedule and recovery after a crash.",
                "The engine is written in Rust, and Python uses the same one through PyO3. Every change of state goes to the store, so an interrupted run carries on where it stopped.",
                "Secrets have their own type, which never reaches the store or the logs and is wiped from memory when each attempt ends.",
                "Any program can be a task. It starts with an empty environment and gets its inputs and secrets over a channel opened with a Noise handshake, and flows made only of commands are written in TOML.",
                "Open source under the MIT licence, published on PyPI and crates.io, with a command line to inspect and control runs.",
              ],
              tags: ["Rust", "Python", "PyO3", "SQLite", "tokio", "Noise"],
              links: [
                { label: "Article", href: "/en/articles/vetflow" },
                { label: "Repository", href: "https://github.com/ptylabs/vetflow" },
                { label: "Documentation", href: "https://ptylabs.github.io/vetflow" },
              ],
            },
            {
              id: "tmuxxer",
              title: "tmuxxer",
              summary: "A Rust terminal utility that brings project directories, tmux sessions and Docker containers into a single fzf picker.",
              details: [
                "A shared project, started with a friend to reduce the friction of changing context.",
                "Creates, attaches to and switches sessions, and adapts to whether it runs inside or outside tmux.",
                "Opens a shell in a running container and supports configurable shortcuts and directories.",
                "Installed through Cargo, with Linux binaries available.",
              ],
              tags: ["Rust", "Linux", "tmux", "fzf", "Docker"],
              links: [{ label: "Repository", href: "https://github.com/ptylabs/tmuxxer" }],
            },
            {
              id: "rookt",
              title: "rookt",
              summary: "A Rust extractor for the Lichess open database that organises millions of games into per-player archives.",
              details: [
                "Downloads, filters and groups games into individual .pgn.zst files, with a live terminal UI.",
                "It began as the data preparation for my bachelor's thesis.",
              ],
              tags: ["Rust", "Data", "Chess"],
              links: [{ label: "Repository", href: "https://github.com/andrewyernau/Rookt" }],
            },
            {
              id: "otracker",
              title: "OTracker",
              summary: "An image and video editor from ptylabs that selects and tracks up to six objects with SAM 2.1, entirely in the browser.",
              details: [
                "The backend only serves the frontend, the models and WASM. There are no uploads, no database and no server-side inference.",
                "Exports PNG and WebP with alpha, WebM VP8 with alpha, and MP4 H.264 with a coloured background.",
              ],
              tags: ["TypeScript", "WASM", "SAM 2.1"],
              links: [{ label: "tracker.yernau.com", href: "https://tracker.yernau.com" }],
            },
          ],
        },
        {
          title: "Research and challenges",
          projects: [
            {
              id: "chess-stylometry",
              title: "Chess stylometry",
              summary: "Bachelor's thesis testing whether a person leaves a recognisable trace when playing, without engine evaluations.",
              details: [
                "A complete pipeline with game extraction, board images and decision-time maps, a Siamese network with triplet loss, and memory-bank inference.",
                "Graded 10/10 and proposed for honours. The results are modest and show signal, and the article has the details.",
              ],
              tags: ["Python", "Metric learning", "Siamese networks"],
              links: [
                { label: "Article", href: "/en/articles/estilometria-ajedrez" },
                { label: "Repository", href: "https://github.com/andrewyernau/tfe_chess_stylometry" },
              ],
            },
            {
              id: "smartecorutas",
              title: "SmartEcoRutas",
              summary: "Second place in Retos UPCT 2026 with a heuristic algorithm to optimise urban waste-collection routes in Cartagena.",
              details: [
                "The challenge uses realistic data on containers and operations, sponsored by Lhicarsa, the company that runs the service.",
                "The approach is heuristic, because the problem is too large to solve exactly.",
              ],
              tags: ["Python", "Optimisation", "Heuristics"],
              links: [{ label: "Challenge repository", href: "https://github.com/ptylabs/PR-SmartEcoRutas-Solver" }],
            },
          ],
        },
        {
          title: "Telecommunications and hardware",
          projects: [
            {
              id: "digital-hardware",
              title: "Digital design and microcontrollers",
              summary: "Degree labs in VHDL on ZedBoard and in assembly for the PIC16F876A.",
              details: [
                "A sequential multiplier in VHDL with 18 and 24-bit buses, control through a state machine and output held until the final result, verified with a testbench.",
                "Clock dividers, counters, decoders and timers on ZedBoard.",
                "PIC programs with input and output, lookup tables, USART and analog-to-digital conversion.",
              ],
              tags: ["VHDL", "ZedBoard", "PIC16F876A", "Assembly"],
              links: [
                { label: "ZedBoard repository", href: "https://github.com/andrewyernau/zedboard" },
                { label: "PIC and VHDL repository", href: "https://github.com/andrewyernau/assembly_exercises" },
              ],
            },
            {
              id: "wireless-network",
              title: "Wireless network in La Costera",
              summary: "Design, with Álvaro Hernández, of an internet access network for a village of about 400 people in Murcia.",
              details: [
                "Radio links in the 2.4 and 5 GHz bands, fitting each area to its need and keeping installation cost down.",
                "Covers the choice of materials, the budget and compliance with EIRP regulations.",
              ],
              tags: ["Radio links", "2.4 GHz", "5 GHz", "EIRP"],
              links: [{ label: "Report", href: `${REPORTS}/network%20area%20project` }],
            },
            {
              id: "ectf",
              title: "MITRE eCTF",
              summary: "Took part in the 2025 Embedded Capture the Flag, a competition on the security of embedded systems.",
              details: ["The public repository holds early tests of the encoder, the decoder and a Python simulator."],
              tags: ["Embedded", "Security", "Python"],
              links: [{ label: "Repository", href: "https://github.com/andrewyernau/testeCTF" }],
            },
          ],
        },
        {
          title: "Other",
          projects: [
            {
              id: "rust-api",
              title: "Rust backend API",
              summary: "An Axum API that connected a frontend to a database, integrated external services and validated registered users.",
              details: ["The integration point between the interface, persistence and third-party APIs."],
              tags: ["Rust", "Axum", "APIs"],
            },
            {
              id: "minecraft-plugins",
              title: "Minecraft plugins",
              summary: "Java plugins across different themes, built with Minecraft's plugin APIs and ecosystem.",
              details: ["LibreBuild integrates WorldEdit for schematics, checks protected areas with WorldGuard and differentiates player and administrator permissions."],
              tags: ["Java", "WorldEdit", "WorldGuard"],
              links: [{ label: "LibreBuild", href: "https://github.com/andrewyernau/LibreBuild" }],
            },
          ],
        },
      ],
    },
    articles: {
      title: "Articles",
      description: "Articles and technical documentation by André Yermak Naumenko.",
      articlesTitle: "Articles",
      items: [
        {
          id: "coma-flotante-vectorizacion",
          title: "Floating point, matrices and why my Rust loop was slow",
          date: "2026",
          summary: "I measured dot products and matrix multiplications in Rust and NumPy. What I found says more about the order of operations and floating point than about the language.",
          body: [
            { kind: "p", text: "At work I use Python and NumPy for almost everything to do with data, and I write more and more tools in Rust. I took it for granted that Rust, being compiled, would beat NumPy at any numerical work. An article by Stefano Bosisio on multiplying matrices in Rust to train a language model made me doubt it, and I wanted to check on my own machine." },
            { kind: "p", text: "I ran two tests on a Ryzen 7 8745HS, a multiplication of two 1024 by 1024 matrices and a dot product of two vectors with a million elements, always in f32. Each time is the best of several repetitions." },
            { kind: "h2", text: "One matrix and two loops" },
            { kind: "p", text: "I started with what anyone would write with the algebra book open, three nested loops in the order i, j, k. Then I swapped the two inner loops, touching nothing else, and compared with a Rust library and with NumPy." },
            {
              kind: "table",
              head: ["Version", "Time", "GFLOP/s"],
              numeric: [1, 2],
              rows: [
                ["Rust, three loops in order i, j, k", "5043 ms", "0.4"],
                ["Rust, the same loops in order i, k, j", "68.5 ms", "31"],
                ["NumPy with the reference BLAS", "71.6 ms", "30"],
                ["Rust with the matrixmultiply crate", "15.9 ms", "135"],
                ["NumPy with OpenBLAS on one thread", "15.4 ms", "140"],
                ["NumPy with OpenBLAS on 16 threads", "2.5 ms", "866"],
              ],
            },
            { kind: "p", text: "Swapping two loops made it 74 times faster, and the result was identical down to the last bit. The difference is in how memory is walked." },
            {
              kind: "comparison",
              label: "How each loop order walks memory",
              caption: "Matrices are stored row after row. The first order reads B by columns, the second reads everything by rows.",
              columns: [
                { title: "Order i, j, k", items: ["Each step of the inner loop moves down one row of B", "Two consecutive reads are 4 KB apart", "Almost every read has to go beyond the cache", "A single running sum the compiler cannot split"] },
                { title: "Order i, k, j", items: ["The inner loop moves along a row of B and a row of C", "Reads are contiguous and the cache makes use of them", "Each element of C is updated on its own", "The compiler turns it into instructions that handle several at once"] },
              ],
            },
            { kind: "p", text: "With the loops in a good order, Rust ties with the reference BLAS that my distribution's NumPy shipped, which does basically the same. A serious library multiplies in blocks sized for the cache with hand-written kernels, and that is another four times. matrixmultiply and OpenBLAS on one thread end up practically equal. NumPy's final lead comes from OpenBLAS using all 16 threads of the processor without being asked, something Rust would need Rayon or a library that already does it." },
            { kind: "h2", text: "A dot product that will not speed up" },
            { kind: "p", text: "In the dot product there are no loops to swap. It is a single sum over both vectors, and here Rust stayed at the pace of one number at a time. To understand why I had to go down to how a decimal number is stored." },
            { kind: "h2", text: "What a floating-point number is" },
            { kind: "p", text: "An f32 takes 32 bits split into three fields, following the IEEE 754 standard. The first is the sign, 0 for positive and 1 for negative. The next eight are the exponent, stored with a bias of 127 so it can also be negative. The last 23 are the mantissa, the digits of the number in binary, with a leading 1 that is not stored because it is always there. The value is the sign, times 1 point the mantissa, times 2 to the power of the exponent minus 127." },
            {
              kind: "bits",
              label: "The three fields of an f32, with two examples",
              caption: "−6.25 fits exactly in binary. 0.1 does not, because it repeats forever in base two, so the nearest f32 is stored, which is 0.100000001490116.",
              rows: [
                {
                  title: "−6.25",
                  fields: [
                    { name: "Sign, 1 bit", bits: "1", meaning: "Negative" },
                    { name: "Exponent, 8 bits", bits: "10000001", meaning: "129 − 127 = 2" },
                    { name: "Mantissa, 23 bits", bits: "10010000000000000000000", meaning: "1.5625, and 1.5625 × 2² = 6.25" },
                  ],
                },
                {
                  title: "0.1",
                  fields: [
                    { name: "Sign, 1 bit", bits: "0", meaning: "Positive" },
                    { name: "Exponent, 8 bits", bits: "01111011", meaning: "123 − 127 = −4" },
                    { name: "Mantissa, 23 bits", bits: "10011001100110011001101", meaning: "1.6000000238, times 2⁻⁴" },
                  ],
                },
              ],
            },
            { kind: "p", text: "Since almost no decimal fits exactly, every addition rounds its result to the nearest representable number, and that makes order matter. In f64, adding 0.1 and 0.2 first and then 0.3 gives 0.6000000000000001, while adding 0.1 to the result of 0.2 plus 0.3 gives 0.6. In floating point, addition is not associative." },
            { kind: "h2", text: "Why Rust does not vectorise the sum" },
            { kind: "p", text: "Processors have SIMD instructions that work on several numbers at once. A 128-bit register holds 4 f32, AVX2 holds 8 and AVX-512 holds 16. Using them for a dot product means keeping several partial sums at once and combining them at the end, and that changes the order of the additions." },
            {
              kind: "comparison",
              label: "Order of the sum with one accumulator and with sixteen",
              caption: "The same dot product added in two orders. The second does sixteen additions per instruction, but rounds in a different order.",
              columns: [
                { title: "One accumulator, in order", items: ["s += a[0] × b[0]", "s += a[1] × b[1]", "s += a[2] × b[2]", "And so on to the end, each addition waiting for the previous one"] },
                { title: "Sixteen accumulators", items: ["s0 += a[0] × b[0] up to s15 += a[15] × b[15], in one instruction", "s0 += a[16] × b[16] up to s15 += a[31] × b[31], in the next", "And so on to the end, sixteen at a time", "At the end, s0 + s1 + … + s15"] },
              ],
            },
            { kind: "p", text: "Rust guarantees the result of the order I wrote, so it does not reorder the sum on its own. C has -ffast-math to give it permission, but stable Rust has no equivalent. The assembly confirmed it, because the plain loop comes out with addss and mulss, which work on a single number. Writing it with iterators changes nothing." },
            {
              kind: "code",
              text: `fn dot(a: &[f32], b: &[f32]) -> f32 {
    let mut sum = 0.0;
    for i in 0..a.len() {
        sum += a[i] * b[i];
    }
    sum
}`,
            },
            { kind: "p", text: "There are two more brakes. By default the code targets the most basic x86-64, which only guarantees SSE2, and the multiplication and addition are not fused into one FMA instruction, because that changes the rounding too. The fix is to change the order myself. With sixteen accumulators the compiler sees independent operations and packs them into addps and mulps." },
            {
              kind: "code",
              text: `fn dot_lanes(a: &[f32], b: &[f32]) -> f32 {
    let mut acc = [0.0f32; 16];
    let (chunks_a, chunks_b) = (a.chunks_exact(16), b.chunks_exact(16));
    let tail: f32 = chunks_a.remainder().iter()
        .zip(chunks_b.remainder())
        .map(|(x, y)| x * y)
        .sum();
    for (ca, cb) in chunks_a.zip(chunks_b) {
        for lane in 0..16 {
            acc[lane] += ca[lane] * cb[lane];
        }
    }
    acc.iter().sum::<f32>() + tail
}`,
            },
            {
              kind: "table",
              head: ["Version", "Time", "Result"],
              numeric: [1, 2],
              rows: [
                ["Python, loop", "28.1 ms", "442898.02"],
                ["NumPy with the reference BLAS", "0.638 ms", "442770.56"],
                ["Rust, loop or iterators", "0.637 ms", "442770.56"],
                ["Rust, 16 accumulators", "0.062 ms", "442898.72"],
                ["Rust, 16 accumulators and target-cpu=native", "0.064 ms", "442898.72"],
                ["NumPy with OpenBLAS", "0.068 ms", "442898.97"],
              ],
            },
            { kind: "p", text: "The sixteen accumulators made it ten times faster and put Rust level with OpenBLAS. Compiling for my processor with target-cpu=native made the function use AVX-512 registers, but at this size it barely showed, because the limit becomes bringing the data in from the cache." },
            { kind: "p", text: "What caught my eye most was the result column. The exact value, computed in f64, is 442898.02. The loop in order is off by 127, and the sixteen accumulators stay within one unit. Adding one at a time piles the error into a single number that keeps growing, while splitting the sum into several partial ones keeps it smaller." },
            { kind: "h2", text: "The NumPy I had installed" },
            { kind: "p", text: "Both tables have a row that surprised me. NumPy does not do the arithmetic in Python, it hands it to a compiled linear algebra library, BLAS. MATLAB does the same with Intel's MKL. But NumPy is only as fast as the BLAS underneath it, and my distribution's package shipped the reference BLAS, which is not optimised. It tied with a plain Rust loop. The NumPy installed with pip ships OpenBLAS and was between four and ten times faster on one thread, and almost thirty times with all of them." },
            { kind: "h2", text: "What I take away" },
            { kind: "p", text: "Rust does not give speed away, but it does not hide it either. The compiler does exactly what I wrote, which is good for a calculation that always gives the same answer and bad if I do not know where to look. Before thinking about hand-written SIMD it pays to look at how I walk memory, because swapping two loops gave 74 times the speed without changing a single bit of the result." },
            { kind: "p", text: "Reordering a sum is a decision about precision, not only about speed. In my test the split sum was faster and also more accurate, but in Rust it is a decision I have to make myself, and I think that is right." },
            { kind: "p", text: "And for serious matrix work, writing the kernel does not pay off. In Rust I would use matrixmultiply, faer or ndarray with BLAS, and Rayon to spread the work across cores. In Python, the first thing I would do now is check which BLAS my NumPy has." },
          ],
          links: [
            { label: "The article by Stefano Bosisio that got me started", href: "https://towardsdatascience.com/writing-llms-in-rust-looking-for-an-efficient-matrix-multiplication-e9539b0cb9d3/" },
          ],
        },
        {
          id: "vetflow",
          title: "Why I wrote vetflow",
          date: "2026",
          summary: "A task orchestrator in Rust with a Python API that you import as a library. It comes from working with Airflow and wanting something simpler, clearer and safer.",
          body: [
            { kind: "p", text: "At work I build data pipelines with Airflow, and over time it left me uneasy. Something as simple as downloading some data, processing it in two parallel branches and loading the result needed a whole platform to deploy and maintain." },
            { kind: "h2", text: "What did not convince me about Airflow" },
            {
              kind: "comparison",
              label: "What has to be running with Airflow and with vetflow",
              caption: "What it takes for a pipeline to run every morning.",
              columns: [
                { title: "Airflow", items: ["Scheduler", "Webserver", "Metadata database", "Workers and, depending on the executor, a broker", "The DAGs, in a folder the scheduler keeps re-reading"] },
                { title: "vetflow", items: ["Your program, which imports vetflow", "One SQLite file per user", "For schedules, a daemon that is your own program"] },
              ],
            },
            { kind: "p", text: "The weight was not only the infrastructure. A DAG's code runs every time the scheduler reads the file, so any call outside a task repeats without anyone asking for it. Data between tasks travels through XCom, is fetched by writing the producing task's name as a string, and is only meant for small values. And a run's logical date is not the moment it runs, which has to be explained to every new person on the project." },
            { kind: "p", text: "None of that is a bug in Airflow. They are decisions of a tool built for large teams and clusters. But for most of the pipelines I have written it was too much, and testing one locally took longer than writing it." },
            { kind: "h2", text: "A library, not a platform" },
            { kind: "p", text: "vetflow goes the other way. You import it like DuckDB or Polars, tasks are plain functions and all the state lives in a single SQLite file. A parameter named like another task receives its output, so the dependencies can be read in the function's own signature." },
            {
              kind: "code",
              text: `import vetflow as vf

@vf.task(cache=True, retries=3, retry_delay=5)
def extract(source: str) -> list[float]:
    return download(source)  # slow and sometimes fails

@vf.task
def total(extract: list[float]) -> float:
    return sum(extract)

flow = vf.Flow("etl", [extract, total])
flow.schedule("0 7 * * *", tz="Europe/Madrid", params={"source": "sensors.csv"})
vf.serve([flow])`,
            },
            { kind: "p", text: "That is already a pipeline that caches the download, retries it with a growing wait when the source fails and runs every morning at seven, Madrid time. If the process dies halfway, it carries on where it stopped without repeating what was done. From any folder, vetflow runs and vetflow show tell what happened, the way docker ps shows containers." },
            { kind: "h2", text: "How data goes from one task to the next" },
            { kind: "p", text: "Tasks do not talk to each other. The engine, written in Rust, is the only thing that touches the store, and Python only declares the tasks and runs their bodies. Every change of state is committed to the store before the next step." },
            {
              kind: "sequence",
              label: "Messages between your code, the engine and the store during a run",
              caption: "Every output is stored before the task that needs it starts. That is why an interrupted run knows exactly what it had finished.",
              lanes: ["Your code", "Rust engine", "SQLite store"],
              steps: [
                { from: 1, to: 2, text: "Reserves the run and renews the reservation while it works" },
                { from: 2, to: 1, text: "Pending requests to pause, cancel or retry" },
                { from: 1, to: 2, text: "extract becomes running" },
                { from: 1, to: 0, text: "Calls extract(source)" },
                { from: 0, to: 1, text: "Returns the list, or an exception" },
                { from: 1, to: 1, text: "Removes any secret from the output" },
                { from: 1, to: 2, text: "Stores the output and done in one transaction" },
                { from: 1, to: 0, text: "Calls total with that output as extract" },
              ],
            },
            { kind: "p", text: "Each task's history is a list of transitions that is only ever appended to, and its current state is the last one. Thanks to that, the command line shows timings, previous states and errors without asking the running process. Pausing, cancelling or retrying from the terminal does not change the state directly either. It leaves a request in the store that the run applies on its next turn, and it works the same for a script and for the daemon." },
            { kind: "h2", text: "Attempts, waits and crashes" },
            {
              kind: "timeline",
              label: "A task that fails twice and another whose process dies",
              caption: "A failure uses up an attempt and the wait doubles each time. A crash uses up none, and the task starts again once the reservation expires.",
              rows: [
                {
                  title: "An API answering 429, with retries=3 and retry_delay=5",
                  segments: [
                    { kind: "fail", text: "Attempt 1, 429", size: 2 },
                    { kind: "wait", text: "5 s", size: 2 },
                    { kind: "fail", text: "Attempt 2, 429", size: 2 },
                    { kind: "wait", text: "10 s", size: 4 },
                    { kind: "done", text: "Attempt 3", size: 2 },
                  ],
                },
                {
                  title: "A process killed with SIGKILL in the middle of a task",
                  segments: [
                    { kind: "run", text: "Attempt running", size: 3 },
                    { kind: "wait", text: "The reservation expires, 27 s", size: 6 },
                    { kind: "done", text: "The daemon takes it over", size: 3 },
                  ],
                },
              ],
            },
            { kind: "p", text: "A failure is an attempt that went wrong. Each task says how many more attempts it deserves and how long to wait between them, and the wait doubles with every failure up to a limit. While a task waits, the rest of the run carries on. If it runs out of attempts it becomes failed, the tasks that depend on it become skipped, and the branches that do not need it finish their work." },
            { kind: "p", text: "A crash is something else. The process that executes a run reserves it in the store and renews that reservation every ten seconds. If it dies, the reservation expires after thirty and another process, usually the daemon, takes the run over. What was finished keeps its output, what was running starts again, and the interrupted attempt does not count as a failure. In a test with real data I killed the process while it waited for a language model, and the daemon took the run over 27 seconds later without anyone touching anything." },
            { kind: "h2", text: "Security from the start" },
            { kind: "p", text: "Almost every pipeline needs some key. vetflow has a Secret type that never reaches the store. Each task declares where each secret comes from, an environment variable or a file, and the value is read when each attempt starts and wiped from memory when it ends. If an exception or an output quotes it, it is replaced by [redacted] before being stored, and the cache key uses the secret's source and version, never its value." },
            { kind: "p", text: "More is designed but not built yet, such as encrypting content with a key per run or labelling data so it cannot leave where it is allowed to be. I would rather say so than promise an isolation the code does not give yet." },
            { kind: "h2", text: "Any program as a task" },
            { kind: "p", text: "Not everything I want to orchestrate is written in Python or Rust. There are shell scripts, Node tools and programs that already exist and that I am not going to rewrite. For them there is the process runner, which starts the program as one more task, with its retries, its cache and its logs." },
            { kind: "p", text: "Starting a process is easy. The hard part is passing it secrets without them ending up in the environment, the arguments or a temporary file, and knowing that whoever answers really is the program that was started. So the program starts with an empty environment, in a folder of its own that is deleted at the end, and talks to vetflow over a socket only it inherits, file descriptor 3." },
            {
              kind: "sequence",
              label: "The handshake between the engine and a program started as a task",
              caption: "Nothing that matters travels until the handshake is done. A token from another attempt, another key or a protocol version it does not speak closes the socket without an answer.",
              lanes: ["Engine in Rust", "Program"],
              steps: [
                { from: 0, to: 1, text: "The run's public key and a token valid for this attempt only" },
                { from: 1, to: 0, text: "hello encrypted with Noise IK, with the token and the versions it speaks" },
                { from: 0, to: 0, text: "Checks the token and picks a common version" },
                { from: 0, to: 1, text: "welcome with the chosen version" },
                { from: 0, to: 1, text: "Inputs, parameters and secrets, now encrypted" },
                { from: 1, to: 0, text: "Log lines and, at the end, the output or an error" },
              ],
            },
            { kind: "p", text: "The handshake is Noise IK, the same pattern WireGuard uses, through the snow library. On a local socket what it brings is less about hiding the data than about authenticating the program, binding the channel to one attempt and agreeing on the protocol version before anything is sent. If the handshake fails or takes more than five seconds, the task fails without retries, because another attempt would fail the same way." },
            { kind: "p", text: "Most programs will never speak this protocol, and they should not have to. vetflow shim does it for them. It opens the channel, runs the program and hands it a JSON document on standard input. What it prints on standard output is the task's result, and what it writes to stderr goes to its log, which vetflow logs shows attempt by attempt." },
            { kind: "h2", text: "Flows without writing a program" },
            { kind: "p", text: "Some flows are just a few commands in a row, such as a nightly backup. A TOML manifest is enough for those, and vetflow serve runs every manifest of a folder with the same store, the same retries and the same recovery as any other flow." },
            {
              kind: "code",
              text: `[[schedule]]
cron = "0 3 * * *"
tz = "Europe/Madrid"

[[task]]
name = "dump"
cmd = ["pg_dump", "--file", "db.sql", "app"]
retries = 2
timeout = "30m"

[[task]]
name = "upload"
cmd = ["./upload.sh", "db.sql"]
after = ["dump"]`,
            },
            { kind: "p", text: "Before starting it reads every manifest and, if something is wrong, says which file and which line. With that, the loose cron jobs of a server get a history, retries and logs per attempt, without writing a line of Python or Rust." },
            { kind: "h2", text: "Built in layers" },
            { kind: "p", text: "The core is built in layers, and each one works without the ones above it. The graph orders the tasks, the executor runs them on tokio with concurrency limits, retries and timeouts, the store keeps everything and the scheduler adds the schedules. On top sit the Python bindings and the command line." },
            { kind: "p", text: "Rust is not only the engine behind Python, it is a complete API too. Both languages share the same store, so a flow written in Python and another in Rust are watched from the same terminal." },
            { kind: "h2", text: "What comes next" },
            { kind: "p", text: "The next big step is verifiers. A task will be able to finish and still not count as good until it passes a schema, a check, a judge based on a language model or a person's review, with policies to retry, repair, escalate or abort. After that come budgets of tokens, cost and time for tasks that run agents." },
          ],
          links: [
            { label: "Code on GitHub", href: "https://github.com/ptylabs/vetflow" },
            { label: "Documentation", href: "https://ptylabs.github.io/vetflow" },
          ],
        },
        {
          id: "estilometria-ajedrez",
          title: "Do people leave a trace when they play chess?",
          date: "2026",
          summary: "A summary of my bachelor's thesis on stylometry from board images and decision times, without a chess engine.",
          body: [
            { kind: "p", text: "My bachelor's thesis, on characterising chess stylometry with machine learning and composite images, does not propose another engine or look for the best move. It asks something narrower, whether a person leaves a recognisable trace when playing." },
            { kind: "h2", text: "Approach" },
            { kind: "p", text: "The work uses Lichess games and has one main restriction, which is not using Stockfish or engine evaluations as an input signal. The system only sees what can be observed directly in the game, as board images and decision-time maps." },
            { kind: "p", text: "These train a Siamese network with metric learning and triplet loss, which produces game embeddings to compare similarity between players." },
            { kind: "h2", text: "System" },
            { kind: "p", text: "The pipeline covers game extraction and filtering, image generation, board-perspective normalisation, training, and inference based on a memory bank. The bank keeps several games per player instead of reducing everything to an average, which makes it possible to retrieve close examples and study the model's confusions." },
            { kind: "h2", text: "Results" },
            { kind: "p", text: "The results are modest, but they show signal." },
            {
              kind: "table",
              head: ["Evaluation", "Result", "Reference"],
              numeric: [1],
              rows: [
                ["Identification, 10 players", "Top-5 of 79.75% to 82.25%", "50% for random Top-5"],
                ["Identification, 200 players", "Top-1 of 2.05%", "0.5% for random Top-1"],
                ["Raw Elo", "MAE of 329.0", "Predictions compressed to the centre"],
                ["Calibrated Elo", "MAE of 260.6", "Out-of-fold linear calibration"],
                ["Elo over 20 games", "MAE of about 224", "Best calibrated method"],
              ],
            },
            { kind: "p", text: "With 200 players exact identification drops sharply, as expected, though it stays about four times above chance. The model was not trained to estimate Elo, but the embedding does carry information about playing level." },
            { kind: "h2", text: "Conclusion" },
            { kind: "p", text: "The system is not a robust authorship identifier and does not try to compete with engine-based methods. It is a complete first implementation of a visual and temporal approach to comparing how people play." },
            { kind: "p", text: "The most valuable outcome is confirming that there is usable signal and understanding the problem better, because style, level, colour, game phase, clock and repertoire are all mixed together. Separating those factors remains future work." },
          ],
          links: [{ label: "Code on GitHub", href: "https://github.com/andrewyernau/tfe_chess_stylometry" }],
        },
      ],
      reportsTitle: "Technical reports",
      reportsIntro: "Coursework from my degree, in Spanish, with its LaTeX source.",
      reportLink: "View source",
      reports: [
        { title: "Wireless network design in La Costera", summary: "Radio links, materials, budget and EIRP regulations to bring internet access to a village.", authors: "André Yermak and Álvaro Hernández", href: `${REPORTS}/network%20area%20project` },
        { title: "Radio communication fundamentals", summary: "Maximum number of walls against distance to keep 54 Mbps on 802.11g, using the path-loss model and a link budget.", authors: "André Yermak and Álvaro Hernández", href: `${REPORTS}/radiocom%20ej1` },
        { title: "Multiple-access techniques", summary: "Mean throughput of slotted ALOHA with M stations and its limit as the number of stations tends to infinity.", authors: "André Yermak and Álvaro Hernández", href: `${REPORTS}/aloha%20ej2` },
        { title: "Optimising an FSA", summary: "The effect of frame length on Frame Slotted ALOHA performance, modelled as a Markov chain.", authors: "Álvaro Hernández and André Yermak", href: `${REPORTS}/ModSim%20FSA` },
      ],
    },
    contact: {
      title: "Contact",
      description: "Email, GitHub and contact form for André Yermak Naumenko.",
      intro: "For opportunities, collaborations or a technical conversation, write to me directly or use the form.",
      channels: { email: "Email", github: "GitHub", linkedin: "LinkedIn", location: "Location", locationValue: "Murcia, Spain" },
      formTitle: "Form",
      name: "Name",
      email: "Email",
      message: "Message",
      messageHint: "Between 10 and 5000 characters.",
      submit: "Send message",
      sending: "Sending…",
      sentTitle: "Message received",
      sentText: "Thank you. I'll get back to you as soon as I can.",
      sendAnother: "Write another message",
      errors: {
        name: "Enter your name, between 2 and 100 characters.",
        email: "Enter a valid email so I can reply.",
        message: "The message must be between 10 and 5000 characters.",
      },
      limited: "Too many messages have been sent from your connection. Try again in an hour or write to the address above.",
      failure: "The message could not be sent. Your text is still here, so you can try again in a few minutes or write to the address above.",
    },
  },
};
