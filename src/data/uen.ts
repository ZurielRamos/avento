export interface Uen {
  slug: string;
  name: string;
  short: string;
  tag: string;
  alt: boolean;
  items: [string, string][];
}

export const uens: Uen[] = [
  { slug: 'umo', name: 'UMO®', short: 'UMO', alt: false,
    tag: 'Producción de elementos para la industria OEM.',
    items: [
      ['OTIF > 98%', 'Ejecutamos con eficiencia, calidad, agilidad y automatización.'],
      ['El Mejor Proveedor', 'Nuestra aspiración es ser el proveedor preferido de piezas metalmecánicas OEM y B2B.'],
      ['Procesos Clave', 'Expertos en soldadura, doblado de tubería, pintura MM y troquelado.'],
      ['Diseño Ágil', 'Operamos de manera costo-eficiente con herramentales de bajo costo.'],
    ] },
  { slug: 'seki-thermoliner', name: 'SEKI / Thermoliner Seats', short: 'Seki / Thermoliner', alt: true,
    tag: 'Innovación en poliuretano para vehículos livianos como motocicletas, UTVs y ATVs.',
    items: [
      ['2 Meses', 'Un Time to Market ágil respaldado por moldes de bajo costo.'],
      ['Conocimiento del Consumidor', 'Entendemos al usuario final y convertimos sus necesidades en productos reales.'],
      ['Flexibilidad', 'Alta capacidad en diseños y materiales, destacando en corridas cortas.'],
      ['Visión Global', 'Atendemos mercados OEM y Aftermarket, impulsados por networking e investigación mundial.'],
    ] },
  { slug: 'nubo', name: 'NUBO - Tendencias en Bienestar', short: 'Nubo', alt: false,
    tag: 'Masificador de tendencias en bienestar y descanso a base de poliuretano.',
    items: [
      ['Adaptabilidad B2B2C', 'Nos adaptamos a la estrategia y necesidades exactas de nuestros clientes.'],
      ['Make to Stock', 'Viabilizamos el negocio gestionando inventarios inteligentemente sin ser un retailer.'],
      ['Conexión Estratégica', 'Somos adaptadores expertos que conectan las tendencias del mercado con la rentabilidad.'],
      ['Bajo Volumen', 'Capacidad operativa para ejecutar corridas de bajo volumen con marcas propias o de terceros.'],
    ] },
];
