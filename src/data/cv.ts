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
        "Diseño y desarrollo webs, sistemas y apps a medida para negocios y profesionales. 6 proyectos web y 3 apps de escritorio publicados para clínicas, gimnasios, agro y educación.",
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
      consideraciones: [
        "Requiere cargar la información inicial de pacientes y profesionales.",
        "Necesita conexión a internet y un plan de suscripción.",
        "Pasar las historias en papel al sistema lleva tiempo y organización.",
      ],
      idealPara:
        "Consultorios, clínicas y centros de salud que quieren ordenar la historia clínica y la agenda.",
      imagen: "kura",
      enlace: "https://kuramedical.com.ar",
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
      consideraciones: [
        "Hay que configurar planes, rutinas y horarios al empezar.",
        "La carga inicial de socios lleva tiempo.",
        "Funciona con conexión a internet.",
      ],
      idealPara:
        "Gimnasios, centros de entrenamiento y espacios deportivos que necesitan ordenar socios, rutinas y cobros.",
      imagen: "espartagym",
      enlace: "https://www.espartagym.com",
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
      consideraciones: [
        "Requiere configurar servicios, horarios y profesionales.",
        "Los clientes tienen que usar el sistema online.",
        "Tiene un costo mensual según el plan.",
      ],
      idealPara: "Consultorios, profesionales y negocios de servicios que trabajan con turnos.",
      imagen: "turnomaster",
      enlace: "https://www.turnomaster.com.ar/",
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
      consideraciones: [
        "No es una tienda online: no se compra desde la web.",
        "Necesita fotos y textos actualizados para lucirse.",
        "Requiere mantenimiento si cambian productos o novedades.",
      ],
      idealPara:
        "Empresas agrícolas, ganaderas, industriales o familiares que necesitan mostrar lo que hacen.",
      imagen: "elsocorro",
      enlace: "https://elsocorrosrl.com",
      tecnologias: ["Astro", "TailwindCSS"],
    },
    {
      nombre: "Nivel Superior El Nacional",
      slug: "nivel-superior-el-nacional",
      descripcion:
        "Reúne carreras, inscripción, la muestra de astronomía y los videojuegos educativos en un solo sitio.",
      descripcionLarga:
        "Sitio institucional de la Escuela Superior El Nacional con las carreras, la inscripción y la difusión de un taller de introducción a la programación. Incluye la muestra «Astrónomos por un día», un catálogo de videojuegos educativos creados por estudiantes y su reproducción en el navegador con Pyodide y WebAssembly. El contenido se administra desde módulos de datos y la navegación conserva los enlaces históricos.",
      caracteristicas: [
        "Información de carreras, inscripción y contacto.",
        "Página de la muestra «Astrónomos por un día».",
        "Catálogo de videojuegos educativos creados por estudiantes.",
        "Juegos que se pueden probar en el navegador.",
      ],
      ventajas: [
        "Centraliza toda la información institucional en un solo lugar.",
        "Ayuda a difundir carreras, talleres y proyectos.",
        "Los juegos hacen la propuesta más atractiva para los estudiantes.",
      ],
      consideraciones: [
        "El contenido institucional necesita actualizarse cada año.",
        "Los juegos pueden tardar unos segundos en cargar.",
        "Requiere coordinación con el equipo de la institución.",
      ],
      idealPara:
        "Escuelas, institutos y universidades que quieren mostrar su oferta y sus proyectos.",
      imagen: "nivelsuperior",
      enlace: "https://nivelsuperiorelnacional.vercel.app",
      tecnologias: ["Astro", "React", "TailwindCSS", "TypeScript"],
      publico: true,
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
      consideraciones: [
        "Depende de APIs públicas: si una falla, puede demorar.",
        "No es asesoramiento financiero ni una recomendación de inversión.",
        "Los datos pueden tener unos minutos de diferencia.",
      ],
      idealPara:
        "Personas, estudiantes y periodistas que quieren seguir los indicadores económicos de Argentina.",
      imagen: "argentista",
      enlace: "https://argentista.vercel.app",
      tecnologias: ["Astro", "React", "TailwindCSS"],
    },
  ],
  instalables: [
    {
      nombre: "Negocios Inmobiliarios",
      descripcion: "Sistema de gestión inmobiliaria para Windows, con actualizaciones firmadas.",
      imagen: "negocios-inmobiliarios",
      enlace: "https://github.com/marcoszinga94/gestion-inmobiliaria-releases/releases/latest",
      version: "v0.3.1",
      plataformas: ["Windows"],
      peso: "3,4 MB",
      publico: true,
    },
    {
      nombre: "DictaVoz",
      descripcion:
        "Dictado por voz con modelos locales de Whisper. Atajo global y funcionamiento sin conexión.",
      imagen: "dictavoz",
      enlace: "https://github.com/marcoszinga94/mz-dictavoz/releases/latest",
      version: "v0.1.7",
      plataformas: ["Windows", "Linux"],
      peso: "24 MB",
      tecnologias: ["Python"],
      publico: true,
    },
    {
      nombre: "Auto-clicker",
      descripcion: "Automatización de clics con interfaz nativa. Build en Rust y variante GTK4.",
      imagen: "auto-clicker",
      enlace: "https://github.com/marcoszinga94/mz-auto-clicker/releases/latest",
      version: "v0.1.2",
      plataformas: ["Windows", "Linux"],
      peso: "11,2 MB",
      tecnologias: ["Rust", "Python"],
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

/** Apps de escritorio públicas con instaladores. */
export const instalablesPublicos = data.instalables.filter(
  (instalable) => instalable.publico !== false,
);

export default data;
