import path from 'path';

// eslint-disable-next-line import/no-extraneous-dependencies
import checker from 'vite-plugin-checker';

// eslint-disable-next-line import/no-extraneous-dependencies
import { loadEnv, defineConfig } from 'vite';
// eslint-disable-next-line import/no-extraneous-dependencies
import react from '@vitejs/plugin-react-swc';

// ----------------------------------------------------------------------

const PORT = 3000;

// const env = loadEnv('all', process.cwd());

export default defineConfig({
  // base: env.VITE_BASE_PATH,
  base: './',
  plugins: [react()],
  resolve: {
    alias: [
      {
        find: /^~(.+)/,
        replacement: path.join(process.cwd(), 'node_modules/$1'),
      },
      {
        find: /^src(.+)/,
        replacement: path.join(process.cwd(), 'src/$1'),
      },
    ],
  },
  server: { port: PORT, host: true },
  preview: { port: PORT, host: true },
  optimizeDeps: {
    force: true,
  },
});
