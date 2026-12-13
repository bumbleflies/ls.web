import { localeCodes, pageSlugs, legalPath, pathFor } from '../i18n';
import type { APIRoute } from 'astro';

const legal: Array<'imprint' | 'privacy'> = ['imprint', 'privacy'];
const routes = [
  ...localeCodes.map((locale) => ({ locale, path: pathFor(locale) })),
  ...localeCodes.map((locale) => ({ locale, path: pathFor(locale, 'start') })),
  ...localeCodes.flatMap((locale) => pageSlugs.map((slug) => ({ locale, path: pathFor(locale, slug) }))),
  ...localeCodes.flatMap((locale) => legal.map((key) => ({ locale, path: legalPath(locale, key) }))),
];

export const GET: APIRoute = () => {
  const body = routes.map(({ path }) => {
    const normalized = path.replace(/^\/(en|nl|de)(?=\/|$)/, '').replace(/^\/+|\/+$/g, '');
    const key = legal.find((item) => normalized === (item === 'imprint' ? 'impressum' : 'datenschutz') || normalized === item || normalized === (item === 'imprint' ? 'colofon' : 'privacy'));
    const alternates = key
      ? localeCodes.map((locale) => `<xhtml:link rel="alternate" hreflang="${locale}" href="https://leaguesphere.eu${legalPath(locale, key)}"/>`)
      : localeCodes.map((locale) => `<xhtml:link rel="alternate" hreflang="${locale}" href="https://leaguesphere.eu${normalized ? pathFor(locale, normalized) : pathFor(locale)}"/>`);
    const english = key ? legalPath('en', key) : normalized ? pathFor('en', normalized) : pathFor('en');
    return `<url><loc>https://leaguesphere.eu${path}</loc>${alternates.join('')}<xhtml:link rel="alternate" hreflang="x-default" href="https://leaguesphere.eu${english}"/></url>`;
  }).join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${body}</urlset>`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
