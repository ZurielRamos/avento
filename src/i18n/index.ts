// Idiomas del sitio y tabla de rutas traducidas.
// El español es el idioma principal y no lleva prefijo (/historia/). Inglés y portugués van con /en/ y /pt/.
// Cada página tiene un id estable; su ruta se define por idioma aquí y en ningún otro lugar.
export const locales = ['es', 'en', 'pt'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'es';

/** Datos de cada idioma: etiqueta del selector, atributo lang, código Open Graph y hreflang. */
export const localeInfo: Record<Locale, { label: string; short: string; lang: string; og: string; prefix: string }> = {
  es: { label: 'Español', short: 'ES', lang: 'es', og: 'es_CO', prefix: '' },
  en: { label: 'English', short: 'EN', lang: 'en', og: 'en_US', prefix: '/en' },
  pt: { label: 'Português', short: 'PT', lang: 'pt-BR', og: 'pt_BR', prefix: '/pt' },
};

/** Texto traducido: un valor por idioma. */
export type T<V = string> = Record<Locale, V>;

// Ruta de cada página por idioma (sin el prefijo de idioma, con barra final).
export const routes = {
  home: { es: '/', en: '/', pt: '/' },
  about: { es: '/acerca-de-nosotros/', en: '/about-us/', pt: '/sobre-nos/' },
  model: { es: '/modelo-avento/', en: '/avento-model/', pt: '/modelo-avento/' },
  history: { es: '/acerca-de-nosotros/historia/', en: '/about-us/history/', pt: '/sobre-nos/historia/' },
  milestones: { es: '/acerca-de-nosotros/hitos/', en: '/about-us/milestones/', pt: '/sobre-nos/marcos/' },
  location: { es: '/acerca-de-nosotros/mapa-ubicacion/', en: '/about-us/location/', pt: '/sobre-nos/localizacao/' },
  governance: { es: '/gobierno-corporativo/', en: '/corporate-governance/', pt: '/governanca-corporativa/' },
  org: { es: '/gobierno-corporativo/organigrama/', en: '/corporate-governance/organization-chart/', pt: '/governanca-corporativa/organograma/' },
  code: { es: '/gobierno-corporativo/codigo-de-conducta/', en: '/corporate-governance/code-of-conduct/', pt: '/governanca-corporativa/codigo-de-conduta/' },
  ethics: { es: '/gobierno-corporativo/linea-etica/', en: '/corporate-governance/ethics-line/', pt: '/governanca-corporativa/linha-etica/' },
  units: { es: '/nuestras-uen/', en: '/business-units/', pt: '/unidades-de-negocio/' },
  umo: { es: '/nuestras-uen/umo/', en: '/business-units/umo/', pt: '/unidades-de-negocio/umo/' },
  seki: { es: '/nuestras-uen/seki-thermoliner/', en: '/business-units/seki-thermoliner/', pt: '/unidades-de-negocio/seki-thermoliner/' },
  nubo: { es: '/nuestras-uen/nubo/', en: '/business-units/nubo/', pt: '/unidades-de-negocio/nubo/' },
  talent: { es: '/talento-y-alianzas/', en: '/talent-and-partnerships/', pt: '/talentos-e-parcerias/' },
  work: { es: '/talento-y-alianzas/trabaja-con-nosotros/', en: '/talent-and-partnerships/work-with-us/', pt: '/talentos-e-parcerias/trabalhe-conosco/' },
  supplier: { es: '/talento-y-alianzas/quieres-ser-proveedor/', en: '/talent-and-partnerships/become-a-supplier/', pt: '/talentos-e-parcerias/seja-um-fornecedor/' },
  culture: { es: '/cultura-y-talento/', en: '/culture-and-talent/', pt: '/cultura-e-talento/' },
  compliance: { es: '/centro-de-cumplimiento/', en: '/compliance-center/', pt: '/centro-de-conformidade/' },
  legal: { es: '/centro-de-cumplimiento/documentacion-legal/', en: '/compliance-center/legal-documents/', pt: '/centro-de-conformidade/documentacao-legal/' },
  contact: { es: '/contacto/', en: '/contact/', pt: '/contato/' },
  form: { es: '/contacto/formulario-de-contacto/', en: '/contact/contact-form/', pt: '/contato/formulario-de-contato/' },
} satisfies Record<string, T>;
export type PageId = keyof typeof routes;

/** URL completa (con prefijo de idioma) de una página. Acepta un ancla opcional: path('home', 'en', 'faqs'). */
export const path = (id: PageId, locale: Locale, hash?: string) =>
  `${localeInfo[locale].prefix}${routes[id][locale]}${hash ? `#${hash}` : ''}`;

/** Idioma a partir de la URL. */
export const localeFromPath = (pathname: string): Locale =>
  pathname.startsWith('/en/') || pathname === '/en' ? 'en' : pathname.startsWith('/pt/') || pathname === '/pt' ? 'pt' : 'es';

const byPath = new Map<string, PageId>();
for (const id of Object.keys(routes) as PageId[]) for (const l of locales) byPath.set(path(id, l), id);

/** Id de la página actual a partir de la URL (undefined si no está en la tabla, p. ej. 404). */
export const pageIdFromPath = (pathname: string): PageId | undefined =>
  byPath.get(pathname.endsWith('/') ? pathname : `${pathname}/`);

/** URL de la página actual en cada idioma (para el selector y hreflang). Si no se conoce la página, la portada. */
export const alternates = (pathname: string): T => {
  const id = pageIdFromPath(pathname) ?? 'home';
  return Object.fromEntries(locales.map((l) => [l, path(id, l)])) as T;
};

/** Ayudante para componentes: idioma de la URL, función de rutas ligada a ese idioma y selector de textos. */
export const useLocale = (url: URL) => {
  const locale = localeFromPath(url.pathname);
  return {
    locale,
    to: (id: PageId, hash?: string) => path(id, locale, hash),
    t: <V>(value: T<V>) => value[locale],
  };
};
