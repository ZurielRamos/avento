// Contenido temporal de maquetación para las páginas internas, por idioma.
// Cada página tiene una foto de cabecera y una lista de bloques que renderiza <Blocks />.
// Reemplazar textos e imágenes por el material definitivo de Grupo Avento.
// en.ts y pt.ts son borradores de traducción pendientes de revisión por hablantes nativos.
import type { Locale, PageId } from '../../i18n';
import es from './es';
import en from './en';
import pt from './pt';
type Img = ImageMetadata;
export type Block =
  | { kind: 'split'; eyebrow?: string; title: string; accent?: string; text: string; points?: string[]; image: Img; alt: string; reverse?: boolean; cta?: { label: string; href: string } }
  | { kind: 'cards'; eyebrow?: string; title: string; accent?: string; text?: string; items: [string, string][] }
  | { kind: 'gallery'; eyebrow?: string; title: string; accent?: string; text?: string; images: [Img, string, string][] }
  | { kind: 'stats'; image: Img; alt: string; title: string; items: [string, string][] }
  | { kind: 'steps'; eyebrow?: string; title: string; accent?: string; text?: string; items: [string, string, string][] }
  | { kind: 'quote'; image: Img; alt: string; text: string; by?: string }
  | { kind: 'docs'; eyebrow?: string; title: string; accent?: string; text?: string; items: [string, string][] };

export interface PageContent { hero: { image: Img; alt: string }; blocks: Block[] }

export type Pages = Partial<Record<PageId, PageContent>>;
const all: Record<Locale, Pages> = { es, en, pt };
export const pagesFor = (locale: Locale) => all[locale];
