import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');
  const site = (env.VITE_SITE_URL || '').replace(/\/$/, '');

  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'site-url',
        transformIndexHtml(html) {
          const out = html.replaceAll('%SITE_URL%', site);
          // A relative canonical fails SEO checks and is ignored by Google.
          if (site) return out;
          return out.replace(/\s*<link rel="canonical" href="\/" \/>/, '');
        },
      },
    ],
    build: {
      target: 'es2020',
      chunkSizeWarningLimit: 600,
    },
  };
});
