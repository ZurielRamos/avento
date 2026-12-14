// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
// site: dominio público, necesario para las URL absolutas de Open Graph. Ajustar si el dominio final es otro.
// build.inlineStylesheets: el CSS va dentro del HTML para no bloquear el primer pintado con otra petición.
export default defineConfig({ site: 'https://avento.strategee.us', build: { inlineStylesheets: 'always' } });
