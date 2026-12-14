import { uens, type Uen } from './uen';
import { path, type Locale, type PageId, type T } from '../i18n';

export interface Item {
  id: PageId;
  title: string;
  href: string;
  description: string;
  /** Página con diseño propio (no la genera la ruta dinámica). */
  custom?: boolean;
  uen?: Uen;
}
export interface Section {
  id: PageId;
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
export const city: T = { es: 'Medellín, Colombia', en: 'Medellín, Colombia', pt: 'Medellín, Colômbia' };
/** Redes sociales. URLs temporales: reemplazar por los perfiles oficiales de Grupo Avento. */
export const social = [
  { name: 'LinkedIn', icon: 'linkedin', href: 'https://www.linkedin.com/' },
  { name: 'Instagram', icon: 'instagram', href: 'https://www.instagram.com/' },
  { name: 'Facebook', icon: 'facebook', href: 'https://www.facebook.com/' },
  { name: 'YouTube', icon: 'youtube', href: 'https://www.youtube.com/' },
];

// ——— Estructura del sitio con sus textos por idioma ———
type RawItem = { id: PageId; title: T; description: T; custom?: boolean; hash?: string; uen?: string };
type RawSection = Omit<Section, 'title' | 'short' | 'subtitle' | 'description' | 'href' | 'items'> & {
  title: T; short: T; subtitle: T; description: T; items: RawItem[];
};

const raw: RawSection[] = [
  {
    id: 'home', custom: true, hideInNav: true,
    title: { es: 'Home', en: 'Home', pt: 'Início' }, short: { es: 'Home', en: 'Home', pt: 'Início' },
    subtitle: { es: 'El Eje Central de Grupo Avento', en: 'The Core of Grupo Avento', pt: 'O Eixo Central do Grupo Avento' },
    description: {
      es: 'Un ecosistema de empresas líderes que transforma industrias y mejora vidas.',
      en: 'An ecosystem of leading companies that transforms industries and improves lives.',
      pt: 'Um ecossistema de empresas líderes que transforma indústrias e melhora vidas.',
    },
    items: [
      { id: 'home', hash: 'presentacion', custom: true, title: { es: 'Presentación', en: 'Overview', pt: 'Apresentação' }, description: { es: 'Quiénes somos y qué impulsamos.', en: 'Who we are and what we drive.', pt: 'Quem somos e o que impulsionamos.' } },
      { id: 'home', hash: 'indicadores', custom: true, title: { es: 'Indicadores', en: 'Key figures', pt: 'Indicadores' }, description: { es: 'Resultados que respaldan nuestra operación.', en: 'Results that back our operation.', pt: 'Resultados que sustentam nossa operação.' } },
      { id: 'home', hash: 'partners', custom: true, title: { es: 'Partners', en: 'Partners', pt: 'Parceiros' }, description: { es: 'Aliados que fortalecen el ecosistema.', en: 'Allies that strengthen the ecosystem.', pt: 'Aliados que fortalecem o ecossistema.' } },
      { id: 'home', hash: 'faqs', custom: true, title: { es: 'FAQs', en: 'FAQs', pt: 'Perguntas frequentes' }, description: { es: 'Respuestas a las preguntas más frecuentes.', en: 'Answers to the most common questions.', pt: 'Respostas às perguntas mais frequentes.' } },
    ],
  },
  {
    id: 'about',
    title: { es: 'Acerca de Nosotros', en: 'About Us', pt: 'Sobre Nós' }, short: { es: 'Nosotros', en: 'About', pt: 'Sobre nós' },
    subtitle: { es: 'Legado y Presencia', en: 'Legacy and Presence', pt: 'Legado e Presença' },
    description: {
      es: 'Las organizaciones que perduran no se improvisan, se diseñan. Conoce nuestro modelo, nuestra historia y dónde estamos.',
      en: 'Organizations that endure are not improvised; they are designed. Learn about our model, our history and where we are.',
      pt: 'Organizações que perduram não são improvisadas, são projetadas. Conheça nosso modelo, nossa história e onde estamos.',
    },
    items: [
      { id: 'model', custom: true, title: { es: 'Modelo Avento', en: 'Avento Model', pt: 'Modelo Avento' }, description: { es: 'Seis dimensiones alineadas en un solo sistema.', en: 'Six dimensions aligned in a single system.', pt: 'Seis dimensões alinhadas em um único sistema.' } },
      { id: 'history', title: { es: 'Historia', en: 'History', pt: 'História' }, description: { es: 'El recorrido que ha dado forma al grupo.', en: 'The journey that has shaped the group.', pt: 'A trajetória que deu forma ao grupo.' } },
      { id: 'milestones', title: { es: 'Hitos', en: 'Milestones', pt: 'Marcos' }, description: { es: 'Los momentos que marcan nuestro crecimiento.', en: 'The moments that mark our growth.', pt: 'Os momentos que marcam nosso crescimento.' } },
      { id: 'location', title: { es: 'Mapa Ubicación', en: 'Location', pt: 'Localização' }, description: { es: 'Dónde operamos y cómo llegar.', en: 'Where we operate and how to get there.', pt: 'Onde operamos e como chegar.' } },
    ],
  },
  {
    id: 'governance',
    title: { es: 'Gobierno Corporativo', en: 'Corporate Governance', pt: 'Governança Corporativa' }, short: { es: 'Gobierno', en: 'Governance', pt: 'Governança' },
    subtitle: { es: 'Transparencia y Ética', en: 'Transparency and Ethics', pt: 'Transparência e Ética' },
    description: {
      es: 'Una estructura que no existe para mandar, sino para facilitar la ejecución y alinear incentivos.',
      en: 'A structure that exists not to command, but to enable execution and align incentives.',
      pt: 'Uma estrutura que não existe para mandar, mas para facilitar a execução e alinhar incentivos.',
    },
    items: [
      { id: 'org', title: { es: 'Organigrama', en: 'Organization Chart', pt: 'Organograma' }, description: { es: 'Cómo se ordenan las decisiones y responsabilidades.', en: 'How decisions and responsibilities are organized.', pt: 'Como se organizam as decisões e responsabilidades.' } },
      { id: 'code', title: { es: 'Código de Conducta', en: 'Code of Conduct', pt: 'Código de Conduta' }, description: { es: 'Los principios que guían nuestra forma de actuar.', en: 'The principles that guide how we act.', pt: 'Os princípios que orientam nossa forma de agir.' } },
      { id: 'ethics', title: { es: 'Línea Ética', en: 'Ethics Line', pt: 'Linha Ética' }, description: { es: 'Canal para reportar inquietudes de manera responsable.', en: 'A channel to report concerns responsibly.', pt: 'Canal para relatar preocupações de forma responsável.' } },
    ],
  },
  {
    id: 'units', custom: true,
    title: { es: 'Unidades Estratégicas de Negocio (UEN)', en: 'Strategic Business Units', pt: 'Unidades Estratégicas de Negócio' },
    short: { es: 'Unidades de Negocio', en: 'Business Units', pt: 'Unidades de Negócio' },
    subtitle: { es: 'Diversidad industrial. Un solo estándar.', en: 'Industrial diversity. One standard.', pt: 'Diversidade industrial. Um só padrão.' },
    description: {
      es: 'Tres unidades de negocio que comparten la misma disciplina operativa, enfoque en resultados y mentalidad ganadora.',
      en: 'Three business units that share the same operational discipline, results focus and winning mindset.',
      pt: 'Três unidades de negócio que compartilham a mesma disciplina operacional, foco em resultados e mentalidade vencedora.',
    },
    items: uens.map((u) => ({ id: u.id, uen: u.slug, title: { es: u.short, en: u.short, pt: u.short }, description: u.tag })),
  },
  {
    id: 'talent',
    title: { es: 'Gestión de Talento y Alianzas', en: 'Talent and Partnerships', pt: 'Gestão de Talentos e Parcerias' },
    short: { es: 'Talento y Alianzas', en: 'Talent & Partners', pt: 'Talentos e Parcerias' },
    subtitle: { es: 'Personas y Proveedores', en: 'People and Suppliers', pt: 'Pessoas e Fornecedores' },
    description: {
      es: 'Buscamos liderazgo inspirador y aliados que eleven el estándar de todo el sistema.',
      en: 'We look for inspiring leadership and partners who raise the standard of the whole system.',
      pt: 'Buscamos liderança inspiradora e parceiros que elevem o padrão de todo o sistema.',
    },
    items: [
      { id: 'work', title: { es: 'Trabaja con Nosotros', en: 'Work with Us', pt: 'Trabalhe Conosco' }, description: { es: 'Crece en un ecosistema que valora la ejecución.', en: 'Grow in an ecosystem that values execution.', pt: 'Cresça em um ecossistema que valoriza a execução.' } },
      { id: 'supplier', title: { es: '¿Quieres ser Proveedor?', en: 'Become a Supplier', pt: 'Seja um Fornecedor' }, description: { es: 'Conviértete en aliado de nuestra cadena de suministro.', en: 'Become a partner in our supply chain.', pt: 'Torne-se parceiro da nossa cadeia de suprimentos.' } },
      { id: 'culture', custom: true, title: { es: 'Cultura y Talento', en: 'Culture and Talent', pt: 'Cultura e Talento' }, description: { es: 'Curiosidad, anticipación y ejecución responsable.', en: 'Curiosity, foresight and responsible execution.', pt: 'Curiosidade, antecipação e execução responsável.' } },
    ],
  },
  {
    id: 'compliance', hideInNav: true,
    title: { es: 'Centro de Cumplimiento', en: 'Compliance Center', pt: 'Centro de Conformidade' }, short: { es: 'Cumplimiento', en: 'Compliance', pt: 'Conformidade' },
    subtitle: { es: 'Documentación Legal', en: 'Legal Documentation', pt: 'Documentação Legal' },
    description: {
      es: 'La confianza se gana con hechos. Aquí encuentras la documentación que respalda nuestro cumplimiento.',
      en: 'Trust is earned through actions. Here you will find the documentation that backs our compliance.',
      pt: 'A confiança se conquista com fatos. Aqui você encontra a documentação que sustenta nossa conformidade.',
    },
    items: [
      { id: 'legal', title: { es: 'Documentación Legal', en: 'Legal Documents', pt: 'Documentação Legal' }, description: { es: 'Políticas y documentos legales del grupo.', en: 'The group’s policies and legal documents.', pt: 'Políticas e documentos legais do grupo.' } },
    ],
  },
  {
    id: 'contact', custom: true, cta: true,
    title: { es: 'Contacto y Servicio', en: 'Contact and Service', pt: 'Contato e Atendimento' }, short: { es: 'Contáctanos', en: 'Contact us', pt: 'Fale conosco' },
    subtitle: { es: 'Comunicación Directa', en: 'Direct Communication', pt: 'Comunicação Direta' },
    description: {
      es: 'Hablemos de resultados reales. Cuéntanos qué necesitas y te responderemos.',
      en: "Let's talk about real results. Tell us what you need and we will get back to you.",
      pt: 'Vamos falar de resultados reais. Conte o que você precisa e responderemos.',
    },
    items: [
      { id: 'form', custom: true, title: { es: 'Formulario de Contacto', en: 'Contact Form', pt: 'Formulário de Contato' }, description: { es: 'Escríbenos y un equipo te responderá.', en: 'Write to us and a team member will reply.', pt: 'Escreva para nós e uma equipe responderá.' } },
    ],
  },
];

const cache = new Map<Locale, Section[]>();
/** Navegación del sitio con textos y rutas del idioma indicado. */
export const navFor = (locale: Locale): Section[] => {
  if (!cache.has(locale)) {
    cache.set(locale, raw.map((s) => ({
      ...s,
      title: s.title[locale], short: s.short[locale], subtitle: s.subtitle[locale], description: s.description[locale],
      href: path(s.id, locale),
      items: s.items.map((i) => ({
        id: i.id, custom: i.custom, title: i.title[locale], description: i.description[locale],
        href: path(i.id, locale, i.hash),
        uen: i.uen ? uens.find((u) => u.slug === i.uen) : undefined,
      })),
    })));
  }
  return cache.get(locale)!;
};
