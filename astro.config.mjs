// @ts-check
import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

// https://astro.build/config
export default defineConfig(
  {
    devToolbar: {
      enabled: false,
    },
    integrations: [tailwind()],
    redirects: {
      '/privacy-policy/shuttle-waddle': '/apps/shuttle-waddle/privacy',
    },
  }, // your configuration options here...
  // https://docs.astro.build/en/reference/configuration-reference/
);
