export interface TimelineItem {
  fecha: string;
  titulo: string;
  descripcion: string;
}

export interface CapturaProyecto {
  src: string;
  alt: string;
  tipo: "escritorio" | "movil";
}

export interface CapturaGaleria {
  src: string;
  alt: string;
  tipo: "escritorio" | "movil" | "completa";
}

export interface Proyecto {
  nombre: string;
  /** Slug de la página de caso: /proyectos/<slug>/ */
  slug: string;
  descripcion: string;
  descripcionLarga?: string;
  /** Características explicadas para público general. */
  caracteristicas?: string[];
  /** Puntos a favor del proyecto. */
  ventajas?: string[];
  /** A quién le sirve el proyecto. */
  idealPara?: string;
  imagen: string;
  enlace: string;
  tecnologias?: string[];
  /** Capturas de escritorio y móvil para la galería de la ficha. */
  capturas?: CapturaProyecto[];
  /** Si es false, el proyecto no se muestra en la landing. */
  publico?: boolean;
}

export interface Lenguaje {
  nombre: string;
  icon: string;
  /** Cantidad de repositorios públicos donde aparece. */
  repos: number;
}

/** Captura de pantalla de una app en su ficha individual. */
export interface CapturaApp {
  src: string;
  alt: string;
  /** Ocupa todo el ancho de la galería (capturas horizontales). */
  completa?: boolean;
}

export interface Instalable {
  nombre: string;
  /** Slug de la ficha: /apps/<slug>/ */
  slug: string;
  descripcion: string;
  descripcionLarga?: string;
  caracteristicas?: string[];
  imagen: string;
  enlace: string;
  version: string;
  plataformas: string[];
  peso: string;
  tecnologias?: string[];
  /** Datos extra para apps Android. */
  paquete?: string;
  minAndroid?: string;
  arquitectura?: string;
  permisos?: string[];
  capturas?: CapturaApp[];
  /** Pasos específicos de la app después de instalarla. */
  primerosPasos?: string[];
  notas?: string[];
  /** URL de la página de la release en GitHub (se completa desde la API). */
  releaseUrl?: string;
  /** Fecha ISO de publicación de la release en GitHub. */
  publishedAt?: string;
  /** Si es false, la app no se muestra en la landing. */
  publico?: boolean;
}

export interface MenuItem {
  name: string;
  url: string;
}

export interface Servicio {
  nombre: string;
  descripcion: string;
  caracteristicas: string[];
  /** Nombre de icono Phosphor (ej: "ph:storefront") */
  icono: string;
}

export interface ProcesoStep {
  paso: string;
  titulo: string;
  descripcion: string;
}

export interface SocialLink {
  name: "Email" | "WhatsApp" | "GitHub" | "LinkedIn" | "Instagram";
  url: string;
}

export interface FaqItem {
  pregunta: string;
  respuesta: string;
}

export interface Metrica {
  valor: string;
  etiqueta: string;
}

/** Ítem de un slide de tipo "lista" dentro de un carrusel de Instagram */
export interface CarruselItem {
  /** Nombre de icono Phosphor sin prefijo (ej: "whatsapp-logo") */
  icono?: string;
  titulo: string;
  texto?: string;
}

/**
 * Contenido de cada placa interna del carrusel. La portada y el cierre
 * se arman con los datos del carrusel; estas variantes cubren el cuerpo.
 */
export type CarruselSlide =
  | {
      tipo: "punto";
      /** Nombre de icono Phosphor sin prefijo */
      icono?: string;
      titulo: string;
      texto: string;
      /** Recuadro destacado al pie de la placa */
      nota?: string;
    }
  | { tipo: "lista"; titulo: string; texto?: string; items: CarruselItem[] }
  | { tipo: "dato"; valor: string; etiqueta: string; texto?: string }
  | { tipo: "cierre"; titulo: string; texto: string };

/** Carrusel educativo para Instagram (placas de 1080x1350) */
export interface Carrusel {
  /** Slug usado como carpeta de salida (ej: "errores-web") */
  id: string;
  /** Etiqueta corta que aparece arriba de cada placa */
  categoria: string;
  titulo: string;
  subtitulo: string;
  slides: CarruselSlide[];
  /** Texto de la publicación que acompaña al carrusel */
  caption: string;
  hashtags: string[];
}
