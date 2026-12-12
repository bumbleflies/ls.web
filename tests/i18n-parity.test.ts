import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { legalPath, localizedPath, mailto } from '../src/i18n';

const root = process.cwd();
const locales = ['de', 'en', 'nl'] as const;
type Json = Record<string, unknown>;

function readLocale(locale: string): Json {
  return JSON.parse(readFileSync(resolve(root, `src/i18n/${locale}.json`), 'utf8')) as Json;
}

function keyPaths(value: unknown, prefix = ''): string[] {
  if (Array.isArray(value)) return value.map((_, index) => `${prefix}[${index}]`);
  if (value && typeof value === 'object') {
    return Object.entries(value).flatMap(([key, child]) => keyPaths(child, prefix ? `${prefix}.${key}` : key));
  }
  return [prefix];
}

describe('locale parity', () => {
  it('preserves equivalent page and legal paths when switching locale', () => {
    expect(localizedPath('/de/for-leagues/', 'en')).toBe('/en/for-leagues/');
    expect(localizedPath('/nl/for-clubs/', 'de')).toBe('/de/for-clubs/');
    expect(localizedPath('/impressum/', 'nl')).toBe('/nl/colofon/');
    expect(localizedPath('/en/privacy/', 'de')).toBe('/datenschutz/');
    expect(legalPath('en', 'privacy')).toBe('/en/privacy/');
  });

  it('prefills CTA emails with the required fields and address', () => {
    for (const locale of locales) {
      const href = mailto(locale);
      expect(href).toMatch(/^mailto:leaguesphere@bumbleflies\.de\?subject=/);
      const body = new URLSearchParams(href.split('?')[1]).get('body') ?? '';
      expect(body.toLowerCase()).toMatch(/(league|liga|competitie)/);
      expect(body.toLowerCase()).toMatch(/(number of teams|anzahl teams|aantal teams)/);
      expect(body.toLowerCase()).toMatch(/(current tools|aktuelle tools|huidige tools)/);
    }
  });

  it('provides the same translation keys and array lengths for DE, EN, and NL', () => {
    const keys = Object.fromEntries(locales.map((locale) => [locale, keyPaths(readLocale(locale)).sort()]));
    expect(keys.en).toEqual(keys.de);
    expect(keys.nl).toEqual(keys.de);
  });
});
