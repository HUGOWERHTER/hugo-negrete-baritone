import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://hugonegrete.com',
  redirects: {
    '/repertoire-2': '/repertoire',
    '/media-2': '/media',
    '/photos-2': '/photos',
  },
});
