import { resolve } from 'path';
import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    copyPublicDir: false,
    lib: {
      entry: resolve(__dirname, 'build.js'),
      name: 'lit-gauge',
      fileName: 'index'
    },
    rollupOptions: {
      // lit is a peer dependency — consumers must provide it
      external: [/^lit($|\/)/],
      output: {
        globals: {
          lit: 'Lit',
          'lit/directives/class-map.js': 'LitDirectives.classMap',
          'lit/directives/style-map.js': 'LitDirectives.styleMap',
          'lit/directives/guard.js': 'LitDirectives.guard',
        },
      },
    },
  },
});
