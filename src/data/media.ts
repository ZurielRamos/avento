import type { T } from '../i18n';
import factoryFloor from '../assets/images/factory-floor.jpg';
import welder from '../assets/images/welder.jpg';
import weldingSparks from '../assets/images/welding-sparks.jpg';
import orangeLine from '../assets/images/orange-line.jpg';
import assemblyRail from '../assets/images/assembly-rail.jpg';
import upholsterySewing from '../assets/images/upholstery-sewing.jpg';
import pillows from '../assets/images/pillows.jpg';
import glassTower from '../assets/images/glass-tower.jpg';
import businessmen from '../assets/images/businessmen.jpg';
import medellin from '../assets/images/medellin.jpg';

export const img = {
  factoryFloor, welder, weldingSparks, orangeLine, assemblyRail,
  upholsterySewing, pillows, glassTower, businessmen, medellin,
};

import heroPoster from '../assets/images/posters/hero.jpg';
import ctaPoster from '../assets/images/posters/cta.jpg';
import umoPoster from '../assets/images/posters/umo.jpg';
import nuboPoster from '../assets/images/posters/nubo.jpg';
/** Video de fondo: el póster es una imagen optimizada (AVIF/WebP, tamaños responsivos) que se muestra debajo del video. */
export interface Video { src: string; poster: ImageMetadata }
export const video = {
  hero: { src: '/videos/hero.mp4', poster: heroPoster },
  cta: { src: '/videos/cta.mp4', poster: ctaPoster },
  umo: { src: '/videos/umo.mp4', poster: umoPoster },
  nubo: { src: '/videos/nubo.mp4', poster: nuboPoster },
} satisfies Record<string, Video>;

/** Medios por unidad de negocio: foto y, si existe, video. */
export const uenMedia: Record<string, { image: ImageMetadata; alt: T; video?: Video }> = {
  umo: { image: weldingSparks, video: video.umo, alt: { es: 'Soldador trabajando piezas metalmecánicas en planta', en: 'Welder working on metal parts in a plant', pt: 'Soldador trabalhando peças metalmecânicas na planta' } },
  'seki-thermoliner': { image: upholsterySewing, alt: { es: 'Costura de tapicería para asientos de vehículos livianos', en: 'Upholstery sewing for light-vehicle seats', pt: 'Costura de estofamento para assentos de veículos leves' } },
  nubo: { image: pillows, video: video.nubo, alt: { es: 'Cama con almohadas tejidas en tonos neutros', en: 'Bed with knitted pillows in neutral tones', pt: 'Cama com travesseiros tricotados em tons neutros' } },
};
