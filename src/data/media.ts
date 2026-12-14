import factoryFloor from '../assets/images/factory-floor.jpg';
import metalGrinding from '../assets/images/metal-grinding.jpg';
import welder from '../assets/images/welder.jpg';
import weldingSparks from '../assets/images/welding-sparks.jpg';
import orangeLine from '../assets/images/orange-line.jpg';
import assemblyRail from '../assets/images/assembly-rail.jpg';
import seatProduction from '../assets/images/seat-production.jpg';
import upholsterySewing from '../assets/images/upholstery-sewing.jpg';
import pillows from '../assets/images/pillows.jpg';
import glassTower from '../assets/images/glass-tower.jpg';
import businessmen from '../assets/images/businessmen.jpg';
import medellin from '../assets/images/medellin.jpg';

export const img = {
  factoryFloor, metalGrinding, welder, weldingSparks, orangeLine, assemblyRail,
  seatProduction, upholsterySewing, pillows, glassTower, businessmen, medellin,
};

export interface Video { src: string; poster: string }
export const video = {
  hero: { src: '/videos/hero.mp4', poster: '/videos/hero-poster.jpg' },
  cta: { src: '/videos/cta.mp4', poster: '/videos/cta-poster.jpg' },
  umo: { src: '/videos/umo.mp4', poster: '/videos/umo-poster.jpg' },
  nubo: { src: '/videos/nubo.mp4', poster: '/videos/nubo-poster.jpg' },
} satisfies Record<string, Video>;

/** Medios por unidad de negocio: foto y, si existe, video. */
export const uenMedia: Record<string, { image: ImageMetadata; alt: string; video?: Video }> = {
  umo: { image: metalGrinding, alt: 'Operarios trabajando piezas metalmecánicas en planta', video: video.umo },
  'seki-thermoliner': { image: upholsterySewing, alt: 'Costura de tapicería para asientos de vehículos livianos' },
  nubo: { image: pillows, alt: 'Cama con almohadas tejidas en tonos neutros', video: video.nubo },
};

/** Foto de cabecera para páginas internas que aún no tienen contenido propio. */
export const pageImages: Record<string, { image: ImageMetadata; alt: string }> = {
  '/acerca-de-nosotros/historia/': { image: factoryFloor, alt: 'Interior de una planta metalmecánica' },
  '/acerca-de-nosotros/mapa-ubicacion/': { image: medellin, alt: 'Vista de Medellín, Colombia, con las montañas al fondo' },
  '/talento-y-alianzas/trabaja-con-nosotros/': { image: seatProduction, alt: 'Línea de producción de asientos con operaria' },
  '/talento-y-alianzas/quieres-ser-proveedor/': { image: assemblyRail, alt: 'Sistema de rieles en una línea de ensamble' },
};
