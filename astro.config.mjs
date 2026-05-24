// @ts-check
import { defineConfig } from 'astro/config';
import { d1 } from 'emdash/db';

import emdash from 'emdash/astro';
import cloudflare from '@astrojs/cloudflare';
import react from '@astrojs/react';

// https://astro.build/config
export default defineConfig({
  output: 'server',
  integrations: [react(),
    emdash({ 
      database: d1() 
    })],
  adapter: cloudflare()
});