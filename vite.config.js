import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  server: {
    allowedHosts: ['.westus2.adcproxy.io'],
  },
});
