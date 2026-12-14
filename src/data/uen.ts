import type { PageId, T } from '../i18n';
export interface Uen {
  id: PageId;
  slug: string;
  name: T;
  short: string;
  tag: T;
  alt: boolean;
  items: T<[string, string][]>;
}
export const uens: Uen[] = [
  { id: 'umo', slug: 'umo', short: 'UMO', alt: false,
    name: { es: 'UMO®', en: 'UMO®', pt: 'UMO®' },
    tag: {
      es: 'Producción de elementos para la industria OEM.',
      en: 'Manufacturing of components for the OEM industry.',
      pt: 'Produção de componentes para a indústria OEM.',
    },
    items: {
      es: [
        ['OTIF > 98%', 'Ejecutamos con eficiencia, calidad, agilidad y automatización.'],
        ['El Mejor Proveedor', 'Nuestra aspiración es ser el proveedor preferido de piezas metalmecánicas OEM y B2B.'],
        ['Procesos Clave', 'Expertos en soldadura, doblado de tubería, pintura MM y troquelado.'],
        ['Diseño Ágil', 'Operamos de manera costo-eficiente con herramentales de bajo costo.'],
      ],
      en: [
        ['OTIF > 98%', 'We execute with efficiency, quality, agility and automation.'],
        ['The Best Supplier', 'Our aim is to be the preferred supplier of OEM and B2B metal-mechanical parts.'],
        ['Key Processes', 'Experts in welding, tube bending, metal painting and stamping.'],
        ['Agile Design', 'We operate cost-efficiently with low-cost tooling.'],
      ],
      pt: [
        ['OTIF > 98%', 'Executamos com eficiência, qualidade, agilidade e automação.'],
        ['O Melhor Fornecedor', 'Nossa aspiração é ser o fornecedor preferido de peças metalmecânicas OEM e B2B.'],
        ['Processos-Chave', 'Especialistas em soldagem, dobra de tubos, pintura de metais e estampagem.'],
        ['Design Ágil', 'Operamos de forma custo-eficiente com ferramental de baixo custo.'],
      ],
    } },
  { id: 'seki', slug: 'seki-thermoliner', short: 'Seki / Thermoliner', alt: true,
    name: { es: 'SEKI / Thermoliner Seats', en: 'SEKI / Thermoliner Seats', pt: 'SEKI / Thermoliner Seats' },
    tag: {
      es: 'Innovación en poliuretano para vehículos livianos como motocicletas, UTVs y ATVs.',
      en: 'Polyurethane innovation for light vehicles such as motorcycles, UTVs and ATVs.',
      pt: 'Inovação em poliuretano para veículos leves como motocicletas, UTVs e quadriciclos.',
    },
    items: {
      es: [
        ['2 Meses', 'Un Time to Market ágil respaldado por moldes de bajo costo.'],
        ['Conocimiento del Consumidor', 'Entendemos al usuario final y convertimos sus necesidades en productos reales.'],
        ['Flexibilidad', 'Alta capacidad en diseños y materiales, destacando en corridas cortas.'],
        ['Visión Global', 'Atendemos mercados OEM y Aftermarket, impulsados por networking e investigación mundial.'],
      ],
      en: [
        ['2 Months', 'An agile time to market backed by low-cost molds.'],
        ['Consumer Insight', 'We understand the end user and turn their needs into real products.'],
        ['Flexibility', 'Broad capability in designs and materials, standing out in short runs.'],
        ['Global Vision', 'We serve OEM and aftermarket customers, driven by worldwide networking and research.'],
      ],
      pt: [
        ['2 Meses', 'Um time to market ágil, apoiado por moldes de baixo custo.'],
        ['Conhecimento do Consumidor', 'Entendemos o usuário final e transformamos suas necessidades em produtos reais.'],
        ['Flexibilidade', 'Alta capacidade em designs e materiais, com destaque em lotes curtos.'],
        ['Visão Global', 'Atendemos os mercados OEM e de reposição, impulsionados por networking e pesquisa mundial.'],
      ],
    } },
  { id: 'nubo', slug: 'nubo', short: 'Nubo', alt: false,
    name: { es: 'NUBO - Tendencias en Bienestar', en: 'NUBO - Wellness Trends', pt: 'NUBO - Tendências em Bem-Estar' },
    tag: {
      es: 'Masificador de tendencias en bienestar y descanso a base de poliuretano.',
      en: 'Bringing polyurethane-based wellness and sleep trends to the mass market.',
      pt: 'Massificador de tendências em bem-estar e descanso à base de poliuretano.',
    },
    items: {
      es: [
        ['Adaptabilidad B2B2C', 'Nos adaptamos a la estrategia y necesidades exactas de nuestros clientes.'],
        ['Make to Stock', 'Viabilizamos el negocio gestionando inventarios inteligentemente sin ser un retailer.'],
        ['Conexión Estratégica', 'Somos adaptadores expertos que conectan las tendencias del mercado con la rentabilidad.'],
        ['Bajo Volumen', 'Capacidad operativa para ejecutar corridas de bajo volumen con marcas propias o de terceros.'],
      ],
      en: [
        ['B2B2C Adaptability', "We adapt to our clients' exact strategy and needs."],
        ['Make to Stock', 'We make the business viable by managing inventory smartly, without being a retailer.'],
        ['Strategic Connection', 'We are expert adapters who connect market trends with profitability.'],
        ['Low Volume', 'Operational capacity to run low-volume batches for our own or third-party brands.'],
      ],
      pt: [
        ['Adaptabilidade B2B2C', 'Nos adaptamos à estratégia e às necessidades exatas de nossos clientes.'],
        ['Make to Stock', 'Viabilizamos o negócio gerenciando estoques de forma inteligente, sem ser um varejista.'],
        ['Conexão Estratégica', 'Somos adaptadores especialistas que conectam as tendências do mercado à rentabilidade.'],
        ['Baixo Volume', 'Capacidade operacional para produzir lotes de baixo volume com marcas próprias ou de terceiros.'],
      ],
    } },
];
