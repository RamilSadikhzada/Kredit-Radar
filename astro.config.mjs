import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import react from '@astrojs/react';

// https://astro.build/config
export default defineConfig({
  site: 'https://kreditradar.az',
  integrations: [
    react(),
    tailwind({
      applyBaseStyles: true,
    }),
  ],
});

