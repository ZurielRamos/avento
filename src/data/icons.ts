// Icono de cada página (megamenús y tarjetas), según su id en la tabla de rutas.
import type { PageId } from '../i18n';
const icons: Partial<Record<PageId, string>> = {
  model: 'model', history: 'history', milestones: 'milestones', location: 'map',
  org: 'org', code: 'code', ethics: 'ethics',
  umo: 'umo', seki: 'seat', nubo: 'nubo',
  work: 'work', supplier: 'supplier', culture: 'people', contact: 'hex', form: 'hex',
};
export const iconFor = (id: PageId) => icons[id] ?? 'hex';
