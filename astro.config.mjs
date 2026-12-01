// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://sudonit.com',
  i18n: { defaultLocale: 'ru', locales: ['ru', 'en', 'es'], routing: { prefixDefaultLocale: false } },
  redirects: Object.fromEntries(['', '/en', '/es'].flatMap((l) => [[`${l}/portfolio`, `${l}/#projects`], [`${l}/english`, `${l}/tutoring/`]])),
  integrations: [sitemap({
    filter: (p) => !/glasses|portfolio|english/.test(p),
    i18n: { defaultLocale: 'ru', locales: { ru: 'ru', en: 'en', es: 'es' } },
  })],
});
