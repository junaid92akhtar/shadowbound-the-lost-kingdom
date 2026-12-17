import { defineConfig } from 'vite';

export default defineConfig({
  server: {
    allowedHosts: ['.westus2.adcproxy.io'],
  },
});
