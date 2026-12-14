import { uens, type Uen } from './uen';

export interface Item {
  title: string;
  href: string;
  description: string;
  /** Página con diseño propio (no la genera la ruta dinámica). */
  custom?: boolean;
  uen?: Uen;
}
export interface Section {
  title: string;
  short: string;
  subtitle: string;
  description: string;
  href: string;
  items: Item[];
  custom?: boolean;
  /** Se muestra como botón a la derecha del header. */
  cta?: boolean;
  /** No aparece en el header ni en el megamenú (sí en el pie de página). */
  hideInNav?: boolean;
}

export const email = 'contacto@grupoavento.com';
export const city = 'Medellín, Colombia';
/** Redes sociales. URLs temporales: reemplazar por los perfiles oficiales de Grupo Avento. */
export const social = [
  { name: 'LinkedIn', icon: 'linkedin', href: 'https://www.linkedin.com/' },
  { name: 'Instagram', icon: 'instagram', href: 'https://www.instagram.com/' },
  { name: 'Facebook', icon: 'facebook', href: 'https://www.facebook.com/' },
  { name: 'YouTube', icon: 'youtube', href: 'https://www.youtube.com/' },
];

export const nav: Section[] = [
  {
    title: 'Home', short: 'Home', href: '/', custom: true, hideInNav: true,
    subtitle: 'El Eje Central de Grupo Avento',
    description: 'Un ecosistema de empresas líderes que transforma industrias y mejora vidas.',
    items: [
      { title: 'Presentación', href: '/#presentacion', custom: true, description: 'Quiénes somos y qué impulsamos.' },
      { title: 'Indicadores', href: '/#indicadores', custom: true, description: 'Resultados que respaldan nuestra operación.' },
      { title: 'Partners', href: '/#partners', custom: true, description: 'Aliados que fortalecen el ecosistema.' },
      { title: 'FAQs', href: '/#faqs', custom: true, description: 'Respuestas a las preguntas más frecuentes.' },
    ],
  },
  {
    title: 'Acerca de Nosotros', short: 'Nosotros', href: '/acerca-de-nosotros/',
    subtitle: 'Legado y Presencia',
    description: 'Las organizaciones que perduran no se improvisan, se diseñan. Conoce nuestro modelo, nuestra historia y dónde estamos.',
    items: [
      { title: 'Modelo Avento', href: '/modelo-avento/', custom: true, description: 'Seis dimensiones alineadas en un solo sistema.' },
      { title: 'Historia', href: '/acerca-de-nosotros/historia/', description: 'El recorrido que ha dado forma al grupo.' },
      { title: 'Hitos', href: '/acerca-de-nosotros/hitos/', description: 'Los momentos que marcan nuestro crecimiento.' },
      { title: 'Mapa Ubicación', href: '/acerca-de-nosotros/mapa-ubicacion/', description: 'Dónde operamos y cómo llegar.' },
    ],
  },
  {
    title: 'Gobierno Corporativo', short: 'Gobierno', href: '/gobierno-corporativo/',
    subtitle: 'Transparencia y Ética',
    description: 'Una estructura que no existe para mandar, sino para facilitar la ejecución y alinear incentivos.',
    items: [
      { title: 'Organigrama', href: '/gobierno-corporativo/organigrama/', description: 'Cómo se ordenan las decisiones y responsabilidades.' },
      { title: 'Código de Conducta', href: '/gobierno-corporativo/codigo-de-conducta/', description: 'Los principios que guían nuestra forma de actuar.' },
      { title: 'Línea Ética', href: '/gobierno-corporativo/linea-etica/', description: 'Canal para reportar inquietudes de manera responsable.' },
    ],
  },
  {
    title: 'Unidades Estratégicas de Negocio (UEN)', short: 'Unidades de Negocio', href: '/nuestras-uen/', custom: true,
    subtitle: 'Diversidad industrial. Un solo estándar.',
    description: 'Tres unidades de negocio que comparten la misma disciplina operativa, enfoque en resultados y mentalidad ganadora.',
    items: uens.map((u) => ({
      title: u.short, href: `/nuestras-uen/${u.slug}/`, description: u.tag, uen: u,
    })),
  },
  {
    title: 'Gestión de Talento y Alianzas', short: 'Talento y Alianzas', href: '/talento-y-alianzas/',
    subtitle: 'Personas y Proveedores',
    description: 'Buscamos liderazgo inspirador y aliados que eleven el estándar de todo el sistema.',
    items: [
      { title: 'Trabaja con Nosotros', href: '/talento-y-alianzas/trabaja-con-nosotros/', description: 'Crece en un ecosistema que valora la ejecución.' },
      { title: '¿Quieres ser Proveedor?', href: '/talento-y-alianzas/quieres-ser-proveedor/', description: 'Conviértete en aliado de nuestra cadena de suministro.' },
      { title: 'Cultura y Talento', href: '/cultura-y-talento/', custom: true, description: 'Curiosidad, anticipación y ejecución responsable.' },
    ],
  },
  {
    title: 'Centro de Cumplimiento', short: 'Cumplimiento', href: '/centro-de-cumplimiento/', hideInNav: true,
    subtitle: 'Documentación Legal',
    description: 'La confianza se gana con hechos. Aquí encuentras la documentación que respalda nuestro cumplimiento.',
    items: [
      { title: 'Documentación Legal', href: '/centro-de-cumplimiento/documentacion-legal/', description: 'Políticas y documentos legales del grupo.' },
    ],
  },
  {
    title: 'Contacto y Servicio', short: 'Contáctanos', href: '/contacto/', custom: true, cta: true,
    subtitle: 'Comunicación Directa',
    description: 'Hablemos de resultados reales. Cuéntanos qué necesitas y te responderemos.',
    items: [
      { title: 'Formulario de Contacto', href: '/contacto/formulario-de-contacto/', custom: true, description: 'Escríbenos y un equipo te responderá.' },
    ],
  },
];

export const footerLinks = [
  { title: 'Inicio', href: '/' },
  { title: 'Modelo Avento', href: '/modelo-avento/' },
  { title: 'Nuestras UEN', href: '/nuestras-uen/' },
  { title: 'Cultura y Talento', href: '/cultura-y-talento/' },
  { title: 'Gobierno Corporativo', href: '/gobierno-corporativo/' },
  { title: 'Talento y Alianzas', href: '/talento-y-alianzas/' },
  { title: 'Centro de Cumplimiento', href: '/centro-de-cumplimiento/' },
  { title: 'Documentación Legal', href: '/centro-de-cumplimiento/documentacion-legal/' },
  { title: 'Contacto', href: '/contacto/' },
];
