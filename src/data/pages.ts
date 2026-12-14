// Contenido temporal de maquetación para las páginas internas.
// Cada página tiene una foto de cabecera y una lista de bloques que renderiza <Blocks />.
// Reemplazar textos e imágenes por el material definitivo de Grupo Avento.
import { img } from './media';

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

const contact = { label: 'Escríbenos', href: '/contacto/formulario-de-contacto/' };

export const pages: Record<string, PageContent> = {
  // ——— Acerca de Nosotros ———
  '/acerca-de-nosotros/': {
    hero: { image: img.glassTower, alt: 'Fachada de vidrio de un edificio corporativo al atardecer' },
    blocks: [
      { kind: 'split', eyebrow: 'Quiénes somos', title: 'Un grupo empresarial', accent: 'diseñado para perdurar.', text: 'Grupo Avento reúne empresas industriales que comparten una misma forma de pensar y de ejecutar. Alineamos propósito, estrategia y operación para crecer con estabilidad.', points: ['Sede en Medellín, Colombia', 'Tres unidades estratégicas de negocio', 'Mercados OEM, B2B y B2B2C'], image: img.factoryFloor, alt: 'Interior de una planta metalmecánica' },
      { kind: 'stats', image: img.weldingSparks, alt: 'Chispas de soldadura en una planta', title: 'Una operación que se mide en resultados', items: [['98%', 'OTIF'], ['20', 'Años de experiencia'], ['3', 'Unidades de negocio'], ['6', 'Dimensiones del modelo']] },
    ],
  },
  '/acerca-de-nosotros/historia/': {
    hero: { image: img.factoryFloor, alt: 'Interior de una planta metalmecánica' },
    blocks: [
      { kind: 'split', eyebrow: 'Nuestro origen', title: 'Conocemos la industria', accent: 'desde adentro.', text: 'Nacimos en la planta, resolviendo problemas reales de manufactura. Esa experiencia directa sigue siendo la base de cómo decidimos y ejecutamos hoy.', image: img.welder, alt: 'Soldador trabajando en una planta metalmecánica' },
      { kind: 'steps', eyebrow: 'Recorrido', title: 'Cómo llegamos', accent: 'hasta aquí.', items: [['Etapa 01', 'Los inicios', 'Un taller metalmecánico enfocado en piezas a la medida para clientes industriales.'], ['Etapa 02', 'Especialización', 'Procesos clave de soldadura, doblado de tubería y troquelado con estándar OEM.'], ['Etapa 03', 'Diversificación', 'Llegan el poliuretano y los asientos para vehículos livianos.'], ['Etapa 04', 'Grupo Avento', 'Tres unidades de negocio bajo un mismo modelo estratégico.']] },
      { kind: 'quote', image: img.welder, alt: 'Soldador trabajando en una planta', text: 'Las organizaciones que perduran no se improvisan, se diseñan.', by: 'Modelo Avento' },
    ],
  },
  '/acerca-de-nosotros/hitos/': {
    hero: { image: img.orangeLine, alt: 'Línea de producción con estructuras metálicas' },
    blocks: [
      { kind: 'steps', eyebrow: 'Línea de tiempo', title: 'Momentos que marcan', accent: 'nuestro crecimiento.', text: 'Cada hito refleja una decisión tomada a tiempo y ejecutada con disciplina.', items: [['Hito 01', 'Primera certificación de calidad', 'Procesos documentados y auditados bajo estándares internacionales.'], ['Hito 02', 'Primer cliente OEM', 'Ingreso a la cadena de suministro de un fabricante de equipo original.'], ['Hito 03', 'Nace Thermoliner Seats', 'Innovación en poliuretano para motocicletas, UTVs y ATVs.'], ['Hito 04', 'Lanzamiento de NUBO', 'Llegada al mercado de bienestar y descanso con modelo B2B2C.'], ['Hito 05', 'OTIF superior al 98 %', 'Entregas completas y a tiempo como estándar del grupo.']] },
      { kind: 'gallery', eyebrow: 'Galería', title: 'Nuestra evolución', accent: 'en imágenes.', images: [[img.assemblyRail, 'Línea de ensamble', 'Ensamble'], [img.upholsterySewing, 'Costura de tapicería para asientos', 'Asientos'], [img.pillows, 'Almohadas de poliuretano', 'Bienestar']] },
    ],
  },
  '/acerca-de-nosotros/mapa-ubicacion/': {
    hero: { image: img.medellin, alt: 'Vista de Medellín, Colombia, con las montañas al fondo' },
    blocks: [
      { kind: 'split', eyebrow: 'Dónde estamos', title: 'Operamos desde', accent: 'Medellín, Colombia.', text: 'Nuestra sede y plantas se ubican en el área metropolitana del Valle de Aburrá, con acceso a los principales corredores logísticos del país.', points: ['Sede administrativa', 'Plantas de manufactura', 'Centro de distribución'], image: img.medellin, alt: 'Panorámica de Medellín', cta: { label: 'Cómo llegar', href: '/contacto/' } },
      { kind: 'cards', eyebrow: 'Sedes', title: 'Nuestras', accent: 'instalaciones.', items: [['Sede corporativa', 'Dirección temporal de maquetación, Medellín.'], ['Planta UMO', 'Dirección temporal de maquetación, Itagüí.'], ['Planta SEKI / NUBO', 'Dirección temporal de maquetación, Envigado.']] },
    ],
  },
  // ——— Gobierno Corporativo ———
  '/gobierno-corporativo/': {
    hero: { image: img.businessmen, alt: 'Dos ejecutivos conversando en una oficina' },
    blocks: [
      { kind: 'split', eyebrow: 'Transparencia y ética', title: 'Una estructura que facilita', accent: 'la ejecución.', text: 'Nuestro gobierno corporativo ordena las decisiones, define responsabilidades claras y alinea los incentivos de todo el sistema.', points: ['Decisiones con dueños claros', 'Controles proporcionales al riesgo', 'Rendición de cuentas periódica'], image: img.glassTower, alt: 'Edificio corporativo de vidrio' },
      { kind: 'cards', eyebrow: 'Principios', title: 'Lo que guía', accent: 'nuestras decisiones.', items: [['Integridad', 'Actuamos igual cuando nadie nos ve.'], ['Transparencia', 'La información fluye con claridad hacia quien la necesita.'], ['Responsabilidad', 'Cada decisión tiene un dueño y un propósito.']] },
    ],
  },
  '/gobierno-corporativo/organigrama/': {
    hero: { image: img.glassTower, alt: 'Fachada de vidrio de un edificio corporativo' },
    blocks: [
      { kind: 'steps', eyebrow: 'Estructura', title: 'Cómo se ordenan', accent: 'las decisiones.', text: 'Estructura temporal de maquetación.', items: [['Nivel 01', 'Asamblea de accionistas', 'Define el rumbo y aprueba la estrategia del grupo.'], ['Nivel 02', 'Junta directiva', 'Supervisa la ejecución y vela por el gobierno corporativo.'], ['Nivel 03', 'Presidencia', 'Lidera el sistema y alinea las unidades de negocio.'], ['Nivel 04', 'Gerencias de UEN', 'Ejecutan la estrategia en cada mercado.']] },
      { kind: 'split', title: 'Estructura al servicio', accent: 'de la operación.', text: 'No existe para mandar, sino para facilitar la ejecución. Cada nivel tiene responsabilidades claras y autonomía para decidir.', image: img.businessmen, alt: 'Ejecutivos conversando', reverse: true },
    ],
  },
  '/gobierno-corporativo/codigo-de-conducta/': {
    hero: { image: img.businessmen, alt: 'Ejecutivos conversando en una oficina' },
    blocks: [
      { kind: 'cards', eyebrow: 'Nuestros compromisos', title: 'Principios que guían', accent: 'nuestra forma de actuar.', items: [['Respeto', 'Tratamos a cada persona con dignidad y equidad.'], ['Cumplimiento', 'Seguimos la ley y nuestras políticas internas.'], ['Conflictos de interés', 'Declaramos y gestionamos cualquier conflicto.'], ['Confidencialidad', 'Protegemos la información de clientes y aliados.'], ['Anticorrupción', 'Cero tolerancia al soborno y al fraude.'], ['Seguridad', 'Cuidamos la integridad de las personas en cada proceso.']] },
      { kind: 'docs', title: 'Descarga', accent: 'el código.', items: [['Código de Conducta', 'PDF · Documento temporal'], ['Política anticorrupción', 'PDF · Documento temporal']] },
    ],
  },
  '/gobierno-corporativo/linea-etica/': {
    hero: { image: img.glassTower, alt: 'Edificio corporativo de vidrio' },
    blocks: [
      { kind: 'steps', eyebrow: 'Cómo funciona', title: 'Un canal seguro', accent: 'y confidencial.', text: 'Cualquier persona puede reportar de buena fe una conducta contraria a nuestros principios.', items: [['Paso 01', 'Reporta', 'Escribe tu caso de forma anónima o identificada.'], ['Paso 02', 'Recibimos', 'Un comité independiente registra el reporte.'], ['Paso 03', 'Investigamos', 'Analizamos los hechos con confidencialidad.'], ['Paso 04', 'Respondemos', 'Informamos el cierre y las acciones tomadas.']] },
      { kind: 'split', title: 'Sin represalias.', accent: 'Con total reserva.', text: 'Protegemos la identidad de quien reporta y prohibimos cualquier represalia. Canal temporal de maquetación.', image: img.businessmen, alt: 'Ejecutivos conversando', cta: contact },
    ],
  },
  // ——— UEN ———
  '/nuestras-uen/umo/': {
    hero: { image: img.welder, alt: 'Soldador trabajando en una planta metalmecánica' },
    blocks: [
      { kind: 'split', eyebrow: 'Capacidades', title: 'Metalmecánica', accent: 'con estándar OEM.', text: 'Producimos piezas metalmecánicas para fabricantes de equipo original, con procesos controlados y entregas a tiempo.', points: ['Soldadura MIG / TIG', 'Doblado de tubería', 'Troquelado', 'Pintura electrostática'], image: img.orangeLine, alt: 'Operario soldando en una estructura metálica', reverse: true },
      { kind: 'gallery', eyebrow: 'Planta', title: 'Así trabajamos', accent: 'en UMO.', images: [[img.factoryFloor, 'Planta metalmecánica', 'Planta'], [img.assemblyRail, 'Línea de ensamble', 'Ensamble'], [img.medellin, 'Vista de Medellín, Colombia', 'Medellín']] },
    ],
  },
  '/nuestras-uen/seki-thermoliner/': {
    hero: { image: img.upholsterySewing, alt: 'Costura de tapicería para asientos' },
    blocks: [
      { kind: 'split', eyebrow: 'Capacidades', title: 'Asientos en poliuretano', accent: 'para vehículos livianos.', text: 'Diseñamos y fabricamos asientos para motocicletas, UTVs y ATVs, con moldes de bajo costo y un time to market de dos meses.', points: ['Espumado de poliuretano', 'Tapicería y costura', 'Moldes de bajo costo', 'Corridas cortas'], image: img.assemblyRail, alt: 'Sistema de rieles en una línea de ensamble', reverse: true },
      { kind: 'gallery', eyebrow: 'Producto', title: 'Del diseño', accent: 'al asiento.', images: [[img.upholsterySewing, 'Costura de tapicería', 'Tapicería'], [img.orangeLine, 'Operario en estructura metálica', 'Estructuras'], [img.factoryFloor, 'Planta de producción', 'Planta']] },
    ],
  },
  '/nuestras-uen/nubo/': {
    hero: { image: img.pillows, alt: 'Cama con almohadas tejidas en tonos neutros' },
    blocks: [
      { kind: 'split', eyebrow: 'Capacidades', title: 'Tendencias en bienestar', accent: 'al alcance del mercado.', text: 'Desarrollamos productos de descanso en poliuretano para marcas propias y de terceros, con inventario make to stock.', points: ['Almohadas y colchonetas', 'Marca propia o de terceros', 'Bajo volumen', 'Modelo B2B2C'], image: img.pillows, alt: 'Almohadas de poliuretano', reverse: true },
      { kind: 'quote', image: img.pillows, alt: 'Almohadas en tonos neutros', text: 'Conectamos las tendencias del mercado con la rentabilidad de nuestros clientes.', by: 'NUBO' },
    ],
  },
  // ——— Talento y Alianzas ———
  '/talento-y-alianzas/': {
    hero: { image: img.factoryFloor, alt: 'Operarios trabajando en una planta de producción' },
    blocks: [
      { kind: 'split', eyebrow: 'Personas y proveedores', title: 'Un ecosistema que eleva', accent: 'el estándar.', text: 'Buscamos personas con liderazgo inspirador y aliados que compartan nuestra disciplina operativa.', image: img.businessmen, alt: 'Ejecutivos conversando', cta: contact },
    ],
  },
  '/talento-y-alianzas/trabaja-con-nosotros/': {
    hero: { image: img.upholsterySewing, alt: 'Operario de tapicería trabajando en su estación' },
    blocks: [
      { kind: 'cards', eyebrow: 'Por qué Avento', title: 'Crece en un ecosistema', accent: 'que valora la ejecución.', items: [['Aprendizaje real', 'Trabajas en la planta y con clientes desde el primer día.'], ['Autonomía', 'Decisiones con dueños claros y espacio para proponer.'], ['Desarrollo', 'Planes de formación y crecimiento por competencias.']] },
      { kind: 'split', eyebrow: 'Vacantes', title: 'Postúlate', accent: 'a nuestras vacantes.', text: 'Envíanos tu hoja de vida y cuéntanos en qué área quieres aportar. Proceso temporal de maquetación.', points: ['Producción y calidad', 'Ingeniería y diseño', 'Administración y finanzas'], image: img.welder, alt: 'Soldador trabajando en planta', cta: contact },
    ],
  },
  '/talento-y-alianzas/quieres-ser-proveedor/': {
    hero: { image: img.assemblyRail, alt: 'Sistema de rieles en una línea de ensamble' },
    blocks: [
      { kind: 'steps', eyebrow: 'Proceso', title: 'Conviértete en', accent: 'aliado estratégico.', items: [['Paso 01', 'Registro', 'Envíanos la información de tu empresa.'], ['Paso 02', 'Evaluación', 'Revisamos capacidades, calidad y cumplimiento.'], ['Paso 03', 'Homologación', 'Validamos muestras y documentación.'], ['Paso 04', 'Alianza', 'Integramos tu empresa a nuestra cadena.']] },
      { kind: 'split', title: 'Lo que buscamos', accent: 'en un proveedor.', text: 'Aliados que compartan nuestro estándar de calidad, cumplimiento y ejecución.', points: ['Calidad certificada', 'Entregas a tiempo', 'Cumplimiento legal'], image: img.orangeLine, alt: 'Línea de producción', reverse: true, cta: contact },
    ],
  },
  // ——— Cumplimiento ———
  '/centro-de-cumplimiento/': {
    hero: { image: img.glassTower, alt: 'Edificio corporativo de vidrio' },
    blocks: [
      { kind: 'split', eyebrow: 'Documentación legal', title: 'La confianza', accent: 'se gana con hechos.', text: 'Aquí encontrarás las políticas y documentos que respaldan nuestro cumplimiento.', image: img.businessmen, alt: 'Ejecutivos conversando' },
    ],
  },
  '/centro-de-cumplimiento/documentacion-legal/': {
    hero: { image: img.glassTower, alt: 'Edificio corporativo de vidrio' },
    blocks: [
      { kind: 'docs', eyebrow: 'Documentos', title: 'Políticas', accent: 'y documentos legales.', text: 'Documentos temporales de maquetación.', items: [['Política de tratamiento de datos', 'PDF · Documento temporal'], ['Términos y condiciones', 'PDF · Documento temporal'], ['Política SAGRILAFT', 'PDF · Documento temporal'], ['Programa de ética empresarial', 'PDF · Documento temporal'], ['Política de calidad', 'PDF · Documento temporal']] },
    ],
  },
};
