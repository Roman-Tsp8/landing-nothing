import { defineConfig } from 'vite';
import vituum from 'vituum';
import pug from '@vituum/vite-plugin-pug';

export default defineConfig(({ command, isPreview }) => ({
  base: command === 'build' || isPreview ? '/landing-nothing/' : '/',
  plugins: [vituum(), pug({ root: './src' })],
  build: {
    assetsInlineLimit: 0,
  },
}));
