import de from './de.json';
import en from './en.json';
import nl from './nl.json';

export const localeCodes = ['de', 'en', 'nl'] as const;
export type Locale = (typeof localeCodes)[number];
export type LocaleContent = typeof de;
export const locales: Record<Locale, LocaleContent> = {
  de,
  en: en as LocaleContent,
  nl: nl as LocaleContent,
};

export const pageSlugs = [
  'for-leagues', 'for-clubs', 'pilot', 'live', 'open-source', 'hosting', 'security', 'contact',
] as const;
export type PageSlug = (typeof pageSlugs)[number];

const legalSlugs: Record<Locale, Record<'imprint' | 'privacy', string>> = {
  de: { imprint: 'impressum', privacy: 'datenschutz' },
  en: { imprint: 'imprint', privacy: 'privacy' },
  nl: { imprint: 'colofon', privacy: 'privacy' },
};

export function pathFor(locale: Locale, slug?: string): string {
  if (!slug) return locale === 'de' ? '/' : `/${locale}/`;
  return locale === 'de' ? `/de/${slug}/` : `/${locale}/${slug}/`;
}

export function startPath(locale: Locale): string {
  return locale === 'de' ? '/de/start/' : `/${locale}/start/`;
}

export function legalPath(locale: Locale, key: 'imprint' | 'privacy'): string {
  const slug = legalSlugs[locale][key];
  return locale === 'de' ? `/${slug}/` : `/${locale}/${slug}/`;
}

export function localizedPath(pathname: string, locale: Locale): string {
  if (pathname.endsWith('/404.html') || pathname.endsWith('/404/')) return pathFor(locale);
  const clean = pathname.replace(/^\/(en|nl|de)(?=\/|$)/, '').replace(/^\/+|\/+$/g, '');
  const legalKey = (Object.keys(legalSlugs.de) as Array<'imprint' | 'privacy'>).find((key) =>
    Object.values(legalSlugs).some((slugs) => clean === slugs[key]),
  );
  if (legalKey && clean === 'impressum' || legalKey && clean === 'imprint' || legalKey && clean === 'colofon') {
    return legalPath(locale, 'imprint');
  }
  if (legalKey && clean === 'datenschutz' || legalKey && clean === 'privacy') {
    return legalPath(locale, 'privacy');
  }
  return clean ? pathFor(locale, clean) : pathFor(locale);
}

export function mailto(locale: Locale): string {
  const copy = locales[locale];
  const subject = locale === 'de' ? 'Liga starten' : locale === 'nl' ? 'Competitie starten' : 'Start your league';
  const body = locale === 'de'
    ? 'Liga/Verband:\nLand:\nAnzahl Teams:\nAktuelle Tools:\nE-Mail:\n'
    : locale === 'nl'
      ? 'Competitie/bond:\nLand:\nAantal teams:\nHuidige tools:\nE-mail:\n'
      : 'League/federation:\nCountry:\nNumber of teams:\nCurrent tools:\nEmail:\n';
  return `mailto:${copy.common.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function formatAccentHeading(
  source: string,
  accent: string,
  options?: { mark?: boolean; breakAfter?: string },
): string {
  let html = escapeHtml(source);
  if (options?.breakAfter) {
    const marker = escapeHtml(options.breakAfter);
    const idx = html.indexOf(`${marker} `);
    if (idx !== -1) {
      html = `${html.slice(0, idx + marker.length)} <br />${html.slice(idx + marker.length + 1)}`;
    }
  }
  const safeAccent = escapeHtml(accent);
  const emClass = options?.mark ? ' class="mark"' : '';
  const accentIdx = html.lastIndexOf(safeAccent);
  if (accentIdx === -1) return html;
  return `${html.slice(0, accentIdx)}<em${emClass}>${safeAccent}</em>${html.slice(accentIdx + safeAccent.length)}`;
}
