import type {
  Lenguaje,
  TimelineItem,
  Proyecto,
  Instalable,
  SocialLink,
  Servicio,
  ProcesoStep,
  FaqItem,
  Metrica,
} from "../types";

interface PortfolioData {
  sobreMi: string[];
  sobreMiCorto: string;
  lenguajes: Lenguaje[];
  experiencias: TimelineItem[];
  proyectos: Proyecto[];
  instalables: Instalable[];
  socialLinks: SocialLink[];
  servicios: Servicio[];
  proceso: ProcesoStep[];
  metricas: Metrica[];
  faq: FaqItem[];
}

const data: PortfolioData = {
  sobreMi: [
    "Mi interés por la tecnología arrancó en la adolescencia: a los 15 años descubrí en la programación una vocación que terminó definiendo mi carrera profesional.",
    "Empecé con proyectos personales, explorando cada línea de código hasta entender que desarrollar software va más allá de la sintaxis: se trata de resolver problemas reales y crear soluciones con impacto.",
    "Hoy trabajo en el desarrollo de aplicaciones completas, aplicando buenas prácticas y priorizando la eficiencia y la calidad en cada entrega.",
  ],
  sobreMiCorto:
    "Soy desarrollador web full stack. Empecé de forma autodidacta y hoy construyo aplicaciones completas, con foco en resolver problemas reales y cuidar la calidad en cada entrega.",
  // Lenguajes detectados en los repositorios públicos de GitHub (30/11/2026).
  // `repos` cuenta los repos donde el lenguaje representa al menos el 5% del código.
  lenguajes: [
    { nombre: "TypeScript", icon: "TypeScript", repos: 8 },
    { nombre: "Python", icon: "Python", repos: 6 },
    { nombre: "Astro", icon: "Astro", repos: 6 },
    { nombre: "CSS", icon: "CSS", repos: 5 },
    { nombre: "JavaScript", icon: "JavaScript", repos: 4 },
    { nombre: "HTML", icon: "HTML", repos: 3 },
    { nombre: "Rust", icon: "Rust", repos: 1 },
  ],
  experiencias: [
    {
      fecha: "2021 - Actualidad",
      titulo: "Desarrollador Full Stack Freelance",
      descripcion:
        "Diseño y desarrollo webs, sistemas y apps a medida para negocios y profesionales. 5 proyectos web y 3 apps de escritorio publicados para clínicas, gimnasios, agro y educación.",
    },
    {
      fecha: "2025 - 2028",
      titulo: "Tecnicatura Superior en Desarrollo de Software",
      descripcion:
        "Formalizando mis conocimientos a nivel técnico y ampliando mi desarrollo web hacia todo tipo de software.",
    },
    {
      fecha: "2020 - 2021",
      titulo: "Argentina Programa 2.0 - Formalización de estudios",
      descripcion:
        "Avancé en mi trayectoria formalizando mis estudios en programación a través del programa Argentina Programa 2.0. En esta etapa adquirí competencias avanzadas trabajando con frameworks como Angular y optimizando el uso de diversas tecnologías.",
    },
    {
      fecha: "...2020",
      titulo: "Autodidacta en programación",
      descripcion:
        "Mi pasión por la programación comenzó de forma autodidacta. A través de pequeños proyectos, tutoriales y repositorios de GitHub, desarrollé las bases que impulsan mi crecimiento constante.",
    },
  ],
  proyectos: [
    {
      nombre: "Kura Medical",
      slug: "kura-medical",
      descripcion:
        "Digitaliza historias clínicas, turnos, recetas y estudios en una sola plataforma para consultorios y centros de salud.",
      descripcionLarga:
        "Sistema completo de gestión clínica desarrollado con React, TypeScript y Supabase, diseñado para digitalizar por completo el historial médico de los pacientes y modernizar la administración de consultorios y centros de salud. Permite crear y gestionar historias clínicas electrónicas con soporte para recetas digitales, órdenes de estudios y derivaciones a especialistas. El módulo de turnos automatiza la asignación de horarios y envía recordatorios inteligentes para reducir las ausencias. Los profesionales pueden acceder al historial completo de cada paciente desde cualquier dispositivo, con búsqueda avanzada y filtros por fecha, especialidad o diagnóstico. Todo respaldado por Supabase con autenticación segura y permisos por rol.",
      caracteristicas: [
        "Historia clínica digital con los datos del paciente en un solo lugar.",
        "Agenda de turnos y recordatorios para reducir las ausencias.",
        "Recetas, órdenes de estudios y derivaciones desde el mismo sistema.",
        "Acceso con permisos para profesionales, administración y pacientes.",
      ],
      ventajas: [
        "Menos papeles y planillas: todo queda ordenado y disponible.",
        "El paciente puede consultar sus estudios sin pedir turno.",
        "Ahorra tiempo en la atención diaria y facilita el seguimiento.",
      ],
      idealPara:
        "Consultorios, clínicas y centros de salud que quieren ordenar la historia clínica y la agenda.",
      imagen: "kura",
      enlace: "https://kuramedical.com.ar",
      capturas: [
        {
          src: "/Images/paginas/kura.webp",
          alt: "Portada de Kura Medical",
          tipo: "escritorio",
        },
        {
          src: "/Images/paginas/kura-medical/escritorio-2.webp",
          alt: "Panel de Kura Medical con agenda y pacientes",
          tipo: "escritorio",
        },
        {
          src: "/Images/paginas/kura-medical/escritorio-3.webp",
          alt: "Planes de Kura Medical",
          tipo: "escritorio",
        },
        {
          src: "/Images/paginas/kura-medical/movil-1.webp",
          alt: "Kura Medical en celular: inicio",
          tipo: "movil",
        },
        {
          src: "/Images/paginas/kura-medical/movil-2.webp",
          alt: "Kura Medical en celular: panel de gestión",
          tipo: "movil",
        },
        {
          src: "/Images/paginas/kura-medical/movil-3.webp",
          alt: "Kura Medical en celular: planes",
          tipo: "movil",
        },
      ],
      tecnologias: ["React", "TailwindCSS", "TypeScript", "Supabase"],
    },
    {
      nombre: "EspartaGym",
      slug: "espartagym",
      descripcion:
        "Centraliza socios, planes, asistencias y pagos para ordenar la operación diaria del gimnasio.",
      descripcionLarga:
        "Plataforma integral para la administración de gimnasios desarrollada con Astro y React, pensada para simplificar la gestión diaria de centros deportivos. Permite registrar socios, asignar planes de entrenamiento personalizados y hacer seguimiento detallado del progreso físico de cada miembro. El panel administrativo centraliza el control de asistencias, la gestión de pagos y la comunicación directa con los socios a través de notificaciones push y correo electrónico. También incluye un módulo de reporting que genera estadísticas de retención, asistencia y rendimiento, facilitando la toma de decisiones para los dueños del gimnasio.",
      caracteristicas: [
        "Registro de socios, planes y datos de contacto.",
        "Rutinas semanales y seguimiento del progreso.",
        "Control de asistencias y pagos de membresías.",
        "Panel para entrenadores y administración.",
      ],
      ventajas: [
        "Ordena la operación diaria y evita planillas sueltas.",
        "Cada socio ve su rutina y su avance desde el celular.",
        "Facilita el cobro y la comunicación con los socios.",
      ],
      idealPara:
        "Gimnasios, centros de entrenamiento y espacios deportivos que necesitan ordenar socios, rutinas y cobros.",
      imagen: "espartagym",
      enlace: "https://www.espartagym.com",
      capturas: [
        {
          src: "/Images/paginas/espartagym.webp",
          alt: "Portada de EspartaGym",
          tipo: "escritorio",
        },
        {
          src: "/Images/paginas/espartagym/escritorio-2.webp",
          alt: "Beneficios y acompañamiento de EspartaGym",
          tipo: "escritorio",
        },
        {
          src: "/Images/paginas/espartagym/escritorio-3.webp",
          alt: "Planes de entrenamiento de EspartaGym",
          tipo: "escritorio",
        },
        {
          src: "/Images/paginas/espartagym/movil-1.webp",
          alt: "EspartaGym en celular: inicio",
          tipo: "movil",
        },
        {
          src: "/Images/paginas/espartagym/movil-2.webp",
          alt: "EspartaGym en celular: planes",
          tipo: "movil",
        },
        {
          src: "/Images/paginas/espartagym/movil-3.webp",
          alt: "EspartaGym en celular: beneficios",
          tipo: "movil",
        },
      ],
      tecnologias: ["Astro", "React", "TailwindCSS"],
    },
    {
      nombre: "TurnoMaster",
      slug: "turnomaster",
      descripcion:
        "Permite reservar turnos online, automatizar recordatorios y reducir las ausencias.",
      descripcionLarga:
        "Sistema completo de reservas online construido desde cero con Astro y React, diseñado para profesionales que necesitan optimizar su agenda sin complicaciones. Cuenta con un panel de administración intuitivo desde donde se gestionan horarios, servicios y profesionales de forma centralizada. Los clientes pueden reservar turnos en segundos, recibir recordatorios automáticos por correo electrónico y sincronizar sus citas con Google Calendar y otras plataformas. Además, incluye un sistema de notificaciones inteligentes que reduce las inasistencias y permite reprogramar sobre la marcha. Todo el flujo está optimizado para funcionar tanto en dispositivos móviles como en escritorio, garantizando una experiencia fluida sin importar desde dónde se acceda.",
      caracteristicas: [
        "Reservas online las 24 horas desde el celular.",
        "Agenda y panel para administrar horarios y servicios.",
        "Recordatorios automáticos por email para reducir ausencias.",
        "Pagos y suscripciones para el negocio.",
      ],
      ventajas: [
        "Los clientes reservan solos y no dependen de llamadas.",
        "Menos ausencias gracias a los recordatorios.",
        "Da una imagen más profesional y ordenada.",
      ],
      idealPara: "Consultorios, profesionales y negocios de servicios que trabajan con turnos.",
      imagen: "turnomaster",
      enlace: "https://www.turnomaster.com.ar/",
      capturas: [
        {
          src: "/Images/paginas/turnomaster.webp",
          alt: "Portada de TurnoMaster",
          tipo: "escritorio",
        },
        {
          src: "/Images/paginas/turnomaster/escritorio-2.webp",
          alt: "Funciones de TurnoMaster",
          tipo: "escritorio",
        },
        {
          src: "/Images/paginas/turnomaster/escritorio-3.webp",
          alt: "Preguntas frecuentes de TurnoMaster",
          tipo: "escritorio",
        },
        {
          src: "/Images/paginas/turnomaster/movil-1.webp",
          alt: "TurnoMaster en celular: inicio",
          tipo: "movil",
        },
        {
          src: "/Images/paginas/turnomaster/movil-2.webp",
          alt: "TurnoMaster en celular: funciones",
          tipo: "movil",
        },
        {
          src: "/Images/paginas/turnomaster/movil-3.webp",
          alt: "TurnoMaster en celular: precio",
          tipo: "movil",
        },
      ],
      tecnologias: ["Astro", "React", "TailwindCSS"],
    },
    {
      nombre: "El Socorro",
      slug: "el-socorro",
      descripcion:
        "Presenta el catálogo, la maquinaria y las novedades de la empresa en una web institucional rápida y clara.",
      descripcionLarga:
        "Web corporativa moderna construida con Astro y TailwindCSS para El Socorro SRL, una empresa del sector agropecuario con amplia trayectoria zonal. El sitio presenta un catálogo completo de productos y servicios agrícolas organizado por categorías, con fotos de alta calidad, descripciones técnicas y precios de referencia. Incluye una galería interactiva de maquinaria y proyectos realizados, un blog con noticias del sector y un formulario de contacto inteligente que deriva las consultas al área correspondiente. Todo el sitio está optimizado para SEO con meta tags, Open Graph y datos estructurados, logrando un excelente rendimiento en buscadores y una experiencia de navegación fluida tanto en desktop como en dispositivos móviles.",
      caracteristicas: [
        "Catálogo de productos y servicios organizado por categorías.",
        "Galería de maquinaria, cultivos y trabajos realizados.",
        "Novedades y contacto directo desde la web.",
        "Diseño adaptable a celular y computadora.",
      ],
      ventajas: [
        "Muestra la empresa de forma profesional y clara.",
        "Los clientes encuentran la información sin llamar.",
        "Es fácil de actualizar y está pensada para aparecer en Google.",
      ],
      idealPara:
        "Empresas agrícolas, ganaderas, industriales o familiares que necesitan mostrar lo que hacen.",
      imagen: "elsocorro",
      enlace: "https://elsocorrosrl.com",
      capturas: [
        {
          src: "/Images/paginas/elsocorro.webp",
          alt: "Portada de El Socorro",
          tipo: "escritorio",
        },
        {
          src: "/Images/paginas/el-socorro/escritorio-2.webp",
          alt: "Servicios de El Socorro",
          tipo: "escritorio",
        },
        {
          src: "/Images/paginas/el-socorro/escritorio-3.webp",
          alt: "Producción agrícola de El Socorro",
          tipo: "escritorio",
        },
        {
          src: "/Images/paginas/el-socorro/movil-1.webp",
          alt: "El Socorro en celular: nosotros",
          tipo: "movil",
        },
        {
          src: "/Images/paginas/el-socorro/movil-2.webp",
          alt: "El Socorro en celular: equipos",
          tipo: "movil",
        },
        {
          src: "/Images/paginas/el-socorro/movil-3.webp",
          alt: "El Socorro en celular: productos",
          tipo: "movil",
        },
      ],
      tecnologias: ["Astro", "TailwindCSS"],
    },
    {
      nombre: "Argentista",
      slug: "argentista",
      descripcion:
        "Proyecto personal: visualiza inflación, dólar y riesgo país con datos públicos actualizados.",
      descripcionLarga:
        "Visualizador interactivo de indicadores económicos argentinos construido con Astro y React, diseñado para mantenerte al tanto de la compleja realidad económica del país con datos siempre actualizados. Consume múltiples APIs públicas en tiempo real para mostrar inflación, cotización del dólar oficial y blue, índices de riesgo país, tasas de interés y reservas del Banco Central. Los datos se presentan mediante gráficos dinámicos interactivos que permiten filtrar por rango de fechas, comparar indicadores entre sí y visualizar tendencias históricas. Incluye alertas personalizables para recibir notificaciones cuando ciertos indicadores alcanzan valores críticos, y un modo oscuro para facilitar la lectura nocturna.",
      caracteristicas: [
        "Dólar oficial, blue, inflación y riesgo país en un solo lugar.",
        "Gráficos para comparar períodos y ver tendencias.",
        "Alertas para seguir indicadores importantes.",
        "Modo oscuro y diseño simple para leer rápido.",
      ],
      ventajas: [
        "Datos claros y actualizados sin buscar en varias páginas.",
        "Es gratis y se puede usar desde el celular.",
        "Ayuda a entender la coyuntura sin ser economista.",
      ],
      idealPara:
        "Personas, estudiantes y periodistas que quieren seguir los indicadores económicos de Argentina.",
      imagen: "argentista",
      enlace: "https://argentista.website",
      capturas: [
        {
          src: "/Images/paginas/argentista.webp",
          alt: "Portada de Argentista",
          tipo: "escritorio",
        },
        {
          src: "/Images/paginas/argentista/escritorio-2.webp",
          alt: "Calculadoras de Argentista",
          tipo: "escritorio",
        },
        {
          src: "/Images/paginas/argentista/escritorio-3.webp",
          alt: "Conversor de moneda de Argentista",
          tipo: "escritorio",
        },
        {
          src: "/Images/paginas/argentista/movil-1.webp",
          alt: "Argentista en celular: indicadores",
          tipo: "movil",
        },
        {
          src: "/Images/paginas/argentista/movil-2.webp",
          alt: "Argentista en celular: calculadora de inflación",
          tipo: "movil",
        },
        {
          src: "/Images/paginas/argentista/movil-3.webp",
          alt: "Argentista en celular: conversor de moneda",
          tipo: "movil",
        },
      ],
      tecnologias: ["Astro", "React", "TailwindCSS"],
    },
  ],
  instalables: [
    {
      nombre: "Negocios Inmobiliarios",
      slug: "negocios-inmobiliarios",
      descripcion: "Sistema de gestión inmobiliaria para Windows, con actualizaciones firmadas.",
      descripcionLarga:
        "Aplicación de escritorio para Windows pensada para ordenar la gestión diaria de una inmobiliaria desde un mismo lugar. Se distribuye con instalador y actualizaciones firmadas, para que cada nueva versión llegue de forma segura y directa.",
      caracteristicas: [
        "Interfaz nativa para Windows.",
        "Actualizaciones firmadas que garantizan versiones íntegras.",
        "Descarga directa desde GitHub Releases.",
      ],
      imagen: "negocios-inmobiliarios",
      enlace:
        "https://github.com/marcoszinga94/gestion-inmobiliaria-releases/releases/download/v0.3.1/Negocios.Inmobiliarios_0.3.1_x64-setup.exe",
      releaseUrl:
        "https://github.com/marcoszinga94/gestion-inmobiliaria-releases/releases/tag/v0.3.1",
      version: "v0.3.1",
      plataformas: ["Windows"],
      peso: "3,6 MB",
      publico: true,
    },
    {
      nombre: "DictaVoz",
      slug: "dictavoz",
      descripcion:
        "Dictado por voz con modelos locales de Whisper. Atajo global y funcionamiento sin conexión.",
      descripcionLarga:
        "Dictado por voz que funciona con modelos locales de Whisper: hablás y el texto aparece donde estés escribiendo. Incluye un atajo global para iniciar el dictado desde cualquier aplicación y funciona sin conexión, porque el procesamiento ocurre en tu equipo.",
      caracteristicas: [
        "Dictado por voz con modelos locales de Whisper.",
        "Atajo global para dictar desde cualquier aplicación.",
        "Funciona sin conexión a internet.",
        "Disponible para Windows y Linux.",
      ],
      imagen: "dictavoz",
      enlace:
        "https://github.com/marcoszinga94/dictavoz/releases/download/v0.1.7/DictaVoz-Setup.exe",
      releaseUrl: "https://github.com/marcoszinga94/dictavoz/releases/tag/v0.1.7",
      version: "v0.1.7",
      plataformas: ["Windows", "Linux"],
      peso: "25,1 MB",
      tecnologias: ["Python"],
      publico: true,
    },
    {
      nombre: "Auto-clicker",
      slug: "auto-clicker",
      descripcion: "Automatización de clics con interfaz nativa. Build en Rust y variante GTK4.",
      descripcionLarga:
        "Herramienta para automatizar clics con interfaz nativa. La build principal está hecha en Rust y también existe una variante con GTK4 para Linux, pensada para tareas repetitivas que necesitan pulsaciones constantes.",
      caracteristicas: [
        "Automatización de clics con interfaz nativa.",
        "Build principal en Rust.",
        "Variante GTK4 para Linux.",
        "Disponible para Windows y Linux.",
      ],
      imagen: "auto-clicker",
      enlace:
        "https://github.com/marcoszinga94/auto-clicker/releases/download/v0.1.2/AutoClicker.exe",
      releaseUrl: "https://github.com/marcoszinga94/auto-clicker/releases/tag/v0.1.2",
      version: "v0.1.2",
      plataformas: ["Windows", "Linux"],
      peso: "11,7 MB",
      tecnologias: ["Rust", "Python"],
      publico: true,
    },
    {
      nombre: "Afinador",
      slug: "afinador",
      descripcion:
        "Afinador cromático por micrófono para guitarra, ukelele, bajo, violín y otros instrumentos.",
      descripcionLarga:
        "Usa el micrófono del teléfono para detectar la nota que estás tocando y muestra cuántos cents te separás de la afinación. Incluye modos por instrumento, modo cromático, metrónomo y herramientas de referencia, y funciona sin conexión.",
      caracteristicas: [
        "Aguja de afinación con nota detectada y desvío en cents.",
        "Modos para guitarra, ukelele, bajo, violín, viola, cello y mandolina.",
        "Modo cromático con referencia de La configurable (440 Hz por defecto).",
        "Filtro de ruido adaptativo para lecturas estables.",
        "Metrónomo y herramientas de referencia incluidos.",
        "Funciona sin conexión.",
      ],
      imagen: "afinador",
      enlace:
        "https://github.com/marcoszinga94/apks-android/releases/download/afinador-v1.0/Afinador-1.0.apk",
      releaseUrl: "https://github.com/marcoszinga94/apks-android/releases/tag/afinador-v1.0",
      version: "v1.0",
      plataformas: ["Android"],
      peso: "6,1 MB",
      paquete: "com.mz.tuner",
      minAndroid: "Android 8.0 o superior",
      arquitectura: "Universal",
      permisos: ["Micrófono"],
      capturas: [
        {
          src: "/Images/apps/afinador/afinador.webp",
          alt: "Pantalla principal de Afinador con la aguja de afinación",
        },
        {
          src: "/Images/apps/afinador/metronomo.webp",
          alt: "Metrónomo de Afinador",
        },
        {
          src: "/Images/apps/afinador/herramientas.webp",
          alt: "Herramientas de referencia de Afinador",
        },
      ],
      primerosPasos: [
        "Al abrirla por primera vez, aceptá el permiso de micrófono.",
        "Elegí el instrumento o activá el modo cromático.",
        "Tocá una cuerda y ajustá hasta que la aguja quede en 0 cents.",
      ],
      publico: true,
    },
    {
      nombre: "Pizarra",
      slug: "pizarra",
      descripcion:
        "Pizarra infinita offline para dibujar, anotar y organizar ideas con formas, conectores y notas.",
      descripcionLarga:
        "Lienzo infinito con zoom y paneo, pensado para pensar y dibujar sin conexión. Reúne lápiz, formas, conectores inteligentes, notas adhesivas, texto e imágenes, con varios tableros, plantillas y respaldo en ZIP.",
      caracteristicas: [
        "Lienzo infinito con paneo, zoom y fondos configurables.",
        "Lápiz, borrador, lazo libre, formas, conectores y texto.",
        "Notas adhesivas, imágenes con recorte y ajuste automático de texto.",
        "Selección múltiple, agrupación, alineación y guías inteligentes.",
        "Varios tableros con búsqueda, plantillas y miniaturas.",
        "Respaldo y restauración de todos los tableros en un ZIP.",
        "Funciona sin conexión.",
      ],
      imagen: "pizarra",
      enlace:
        "https://github.com/marcoszinga94/apks-android/releases/download/pizarra-v1.0/Pizarra-1.0.apk",
      releaseUrl: "https://github.com/marcoszinga94/apks-android/releases/tag/pizarra-v1.0",
      version: "v1.0",
      plataformas: ["Android"],
      peso: "6,5 MB",
      paquete: "com.mz.pizarra",
      minAndroid: "Android 8.0 o superior",
      arquitectura: "Universal",
      permisos: ["Almacenamiento e imágenes (opcional, al insertar contenido)"],
      capturas: [
        {
          src: "/Images/apps/pizarra/pizarra.webp",
          alt: "Lienzo de Pizarra con las herramientas de dibujo",
        },
        {
          src: "/Images/apps/pizarra/pizarra-landscape.webp",
          alt: "Pizarra en modo horizontal",
          completa: true,
        },
      ],
      primerosPasos: [
        "Creá un tablero nuevo o elegí una plantilla para empezar.",
        "Usá la barra inferior para dibujar, agregar formas, texto o notas adhesivas.",
        "Exportá un ZIP desde el menú cuando quieras respaldar tus tableros.",
      ],
      publico: true,
    },
    {
      nombre: "QRLab",
      slug: "qrlab",
      descripcion:
        "Generador de códigos QR offline para texto, URL, Wi-Fi, email, teléfono, SMS, contacto y ubicación.",
      descripcionLarga:
        "Elegís el tipo de contenido, completás los datos y ves la vista previa en tiempo real. Después podés guardar el PNG en la galería, compartirlo con otras apps o copiar el contenido, sin usar la cámara ni leer códigos existentes.",
      caracteristicas: [
        "Texto, URL, Wi-Fi, email, teléfono, SMS, contacto vCard y ubicación.",
        "Vista previa en vivo mientras escribís.",
        "Guardado del PNG en Pictures/QRLab, compartir y copiar contenido.",
        "No usa la cámara: solo genera códigos QR.",
        "Funciona sin conexión.",
      ],
      imagen: "qrlab",
      enlace:
        "https://github.com/marcoszinga94/apks-android/releases/download/qrlab-v1.0/QRLab-1.0.apk",
      releaseUrl: "https://github.com/marcoszinga94/apks-android/releases/tag/qrlab-v1.0",
      version: "v1.0",
      plataformas: ["Android"],
      peso: "7,1 MB",
      paquete: "com.mz.qrlab",
      minAndroid: "Android 8.0 o superior",
      arquitectura: "Universal",
      permisos: ["Almacenamiento (para guardar el PNG)"],
      capturas: [
        {
          src: "/Images/apps/qrlab/texto.webp",
          alt: "QRLab generando un código QR de texto",
        },
        {
          src: "/Images/apps/qrlab/wifi.webp",
          alt: "QRLab generando un código QR de Wi-Fi",
        },
      ],
      primerosPasos: [
        "Elegí el tipo de QR que querés generar.",
        "Completá los datos y revisá la vista previa.",
        "Tocá Guardar para bajar el PNG, Compartir para enviarlo o Copiar contenido.",
      ],
      publico: true,
    },
    {
      nombre: "LocalIA",
      slug: "localia",
      descripcion:
        "Asistente de IA local en tu teléfono con modelos GGUF y dictado Whisper, sin enviar datos a la nube.",
      descripcionLarga:
        "Corre modelos de lenguaje GGUF en el propio dispositivo con llama.cpp y suma dictado por voz con Whisper. La interfaz y las herramientas de agente funcionan en el teléfono, sin cuentas ni servicios externos. El APK no incluye modelos: se agrega un archivo .gguf desde la app.",
      caracteristicas: [
        "Modelos GGUF locales mediante llama-server (llama.cpp).",
        "Chat y herramientas de agente en una interfaz local.",
        "Dictado por voz con whisper.cpp.",
        "Gestión de modelos .gguf desde la propia app.",
        "Los datos y las conversaciones quedan en el dispositivo.",
        "Compatible con teléfonos arm64; el modelo se agrega por separado.",
      ],
      imagen: "localia",
      enlace:
        "https://github.com/marcoszinga94/apks-android/releases/download/localia-v1.6/LocalIA-1.6.apk",
      releaseUrl: "https://github.com/marcoszinga94/apks-android/releases/tag/localia-v1.6",
      version: "v1.6",
      plataformas: ["Android"],
      peso: "9,8 MB",
      paquete: "com.local.qwen3",
      minAndroid: "Android 8.0 o superior",
      arquitectura: "arm64-v8a",
      permisos: ["Micrófono", "Almacenamiento (modelos y archivos)"],
      primerosPasos: [
        "Copiá un modelo GGUF compatible al teléfono, por ejemplo Qwen3 1.7B Q4.",
        "Abrí LocalIA y tocá «Agregar modelo .gguf» para seleccionarlo.",
        "Elegí el modelo y esperá a que arranque el servidor local para chatear o dictar.",
      ],
      notas: [
        "El APK no incluye modelos: tenés que agregar un archivo .gguf.",
        "Solo funciona en dispositivos con CPU arm64-v8a.",
      ],
      publico: true,
    },
  ],
  socialLinks: [
    { name: "Email", url: "marcoszinga94@gmail.com" },
    { name: "WhatsApp", url: "https://wa.me/+5493584406950" },
    { name: "GitHub", url: "https://github.com/marcoszinga94" },
    { name: "Instagram", url: "https://www.instagram.com/marcosfzinga/" },
  ],
  servicios: [
    {
      nombre: "Webs que traen consultas",
      descripcion: "Sitios modernos, veloces y pensados para convertir visitas en clientes reales.",
      caracteristicas: [
        "Diseño a medida y responsive",
        "Optimización SEO desde el inicio",
        "WhatsApp y formularios integrados",
        "Carga rápida en cualquier dispositivo",
      ],
      icono: "ph:storefront",
    },
    {
      nombre: "Sistemas que ordenan tu negocio",
      descripcion:
        "Plataformas completas con panel de administración, usuarios y datos en la nube.",
      caracteristicas: [
        "Panel de administración claro",
        "Autenticación segura y permisos por rol",
        "Base de datos en la nube",
        "Funciones a medida para tu operación",
      ],
      icono: "ph:devices",
    },
    {
      nombre: "Soporte que te quita problemas",
      descripcion: "Tu sitio siempre actualizado, seguro y funcionando sin sobresaltos.",
      caracteristicas: [
        "Actualizaciones y mejoras continuas",
        "Copias de seguridad y monitoreo",
        "Corrección de errores prioritaria",
        "Asesoramiento técnico permanente",
      ],
      icono: "ph:headset",
    },
  ],
  proceso: [
    {
      paso: "1",
      titulo: "Consulta inicial",
      descripcion:
        "Hablamos de tu proyecto, tus objetivos y tus necesidades. Sin costo y sin compromiso.",
    },
    {
      paso: "2",
      titulo: "Propuesta y presupuesto",
      descripcion: "Te presento un plan claro con alcance, plazos y precio antes de empezar.",
    },
    {
      paso: "3",
      titulo: "Desarrollo",
      descripcion: "Construyo tu solución con avances periódicos y comunicación constante.",
    },
    {
      paso: "4",
      titulo: "Entrega y soporte",
      descripcion: "Ponemos el proyecto en marcha y te acompaño después del lanzamiento.",
    },
  ],
  metricas: [
    { valor: "6", etiqueta: "Proyectos web en producción" },
    { valor: "24 h", etiqueta: "Respuesta a tu consulta" },
    { valor: "2 a 8", etiqueta: "Semanas según el proyecto" },
  ],
  faq: [
    {
      pregunta: "¿Cuánto tarda mi proyecto?",
      respuesta:
        "Una web institucional suele estar lista en 2 a 3 semanas. Un sistema con panel y usuarios toma entre 4 y 8 semanas, según el alcance. Los plazos quedan fijados en la propuesta antes de empezar.",
    },
    {
      pregunta: "¿Cuánto cuesta una web o un sistema?",
      respuesta:
        "Cada proyecto es distinto, por eso no manejo precios de lista. Después de la consulta inicial te paso un presupuesto cerrado, con alcance y plazos, sin costos escondidos.",
    },
    {
      pregunta: "¿Trabajás con negocios de otras ciudades?",
      respuesta:
        "Sí. Trabajo de forma remota con clientes de todo el país. Las reuniones se hacen por videollamada y la comunicación diaria es por WhatsApp.",
    },
    {
      pregunta: "¿Hacés webs a medida o usás plantillas?",
      respuesta:
        "Diseño y desarrollo a medida. No uso plantillas genéricas: cada web se adapta a tu negocio, no al revés.",
    },
    {
      pregunta: "¿Qué necesito tener listo para empezar?",
      respuesta:
        "Solo tus objetivos y, si los tenés, tu logo, textos e imágenes. Todo lo demás lo definimos juntos en la consulta inicial.",
    },
    {
      pregunta: "¿Qué pasa después de la entrega?",
      respuesta:
        "Incluyo una capacitación para que puedas usarlo y un período de acompañamiento. Si querés, podés sumar un plan de mantenimiento mensual.",
    },
    {
      pregunta: "¿Puedo pedir cambios más adelante?",
      respuesta:
        "Sí. El proyecto queda a tu nombre y cualquier cambio se cotiza aparte, siempre avisándote antes de avanzar.",
    },
    {
      pregunta: "¿Mis datos y los de mis clientes están seguros?",
      respuesta:
        "Trabajo con bases de datos en la nube, autenticación segura y permisos por rol. Todos los accesos quedan bajo tu control.",
    },
  ],
};

/** Proyectos públicos: son los únicos que se muestran en la landing. */
export const proyectosPublicos = data.proyectos.filter((proyecto) => proyecto.publico !== false);

/** Apps públicas con instaladores o APK descargable. */
export const instalablesPublicos = data.instalables.filter(
  (instalable) => instalable.publico !== false,
);

export default data;
