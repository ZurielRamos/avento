// Icono de cada página (para megamenús y tarjetas), según la última parte de su URL.
const icons: Record<string, string> = {
  'modelo-avento': 'model', historia: 'history', hitos: 'milestones', 'mapa-ubicacion': 'map',
  organigrama: 'org', 'codigo-de-conducta': 'code', 'linea-etica': 'ethics',
  umo: 'umo', 'seki-thermoliner': 'seat', nubo: 'nubo',
  'trabaja-con-nosotros': 'work', 'quieres-ser-proveedor': 'supplier', 'cultura-y-talento': 'people',
};
export const iconFor = (href: string) => icons[href.split('/').filter(Boolean).pop() ?? ''] ?? 'hex';
