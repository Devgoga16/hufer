// @ts-check
import { defineConfig } from 'astro/config';

// Al tener el dominio final, escríbelo en `site` (o define SITE_URL en el hosting).
// Con eso se activan la URL canónica y la imagen para compartir en redes.
export default defineConfig({
  site: process.env.SITE_URL || undefined,
});
