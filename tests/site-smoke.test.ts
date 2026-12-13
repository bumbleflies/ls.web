import { describe, expect, it } from 'vitest';
import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

const root = process.cwd();

function read(path: string) {
  return readFileSync(resolve(root, path), 'utf8');
}

describe('LeagueSphere site requirements', () => {
  it('keeps the required managed-first home hierarchy and exact hero copy', () => {
    const source = read('src/i18n/de.json');
    const home = JSON.parse(source);
    expect(home.home.hero.title).toBe('Der Spieltag gehört aufs Feld.');
    expect(home.home.hero.subhead).toContain('Wir hosten die Plattform.');
    expect(home.home.proof.join(' · ')).toBe('DFFL · Live · EU-Hosting');
    expect(home.home.sections).toEqual([
      'hero', 'proof', 'moments', 'roles', 'live', 'beforeAfter', 'managed',
      'reference', 'pricing', 'faq', 'cta', 'openSource',
    ]);
  });

  it('has static page templates, legal routes, and SEO/agent discovery files', () => {
    for (const file of [
      'src/pages/index.astro',
      'src/pages/[lang]/index.astro',
      'src/pages/[lang]/[page].astro',
      'src/pages/[lang]/[legal].astro',
      'src/pages/impressum.astro',
      'src/pages/datenschutz.astro',
      'src/pages/404.astro',
      'public/robots.txt',
      'public/llms.txt',
      'public/llms-full.txt',
      'public/facts.json',
      'public/agents.md',
      'public/.well-known/security.txt',
    ]) expect(existsSync(resolve(root, file)), `${file} exists`).toBe(true);

    const site = read('src/components/HomePage.astro');
    const links = read('src/i18n/index.ts');
    expect(links).toContain('mailto:${copy.common.email}');
    expect(site).not.toMatch(/<form\b/i);
    expect(JSON.parse(read('src/i18n/de.json')).home.proof.join(' · ')).toBe('DFFL · Live · EU-Hosting');
  });

  it('fills the header logo label', () => {
    const header = read('src/components/SiteHeader.astro');
    expect(header).not.toContain('"LeagueSphere — {copy.common.home}"');
    expect(header).toContain('aria-label={`LeagueSphere — ${copy.common.home}`}');
  });

  it('highlights the whole accent in the hero', () => {
    for (const locale of ['de', 'en', 'nl']) {
      const { hero } = JSON.parse(read(`src/i18n/${locale}.json`)).home;
      expect(hero.title.endsWith(hero.accent), locale).toBe(true);
    }
    expect(JSON.parse(read('src/i18n/de.json')).home.hero.accent).toBe('aufs Feld.');
    expect(read('src/components/HomePage.astro')).toContain('home.hero.accent');
  });

  it('tells the matchday as five timed steps', () => {
    const { items } = JSON.parse(read('src/i18n/de.json')).home.moments;
    expect(items.map((item: { time: string }) => item.time)).toEqual(['VOR DER SAISON', '08:00', '10:00', '13:30', '16:00']);
    expect(items.map((item: { type: string }) => item.type)).toEqual(['bracket', 'checks', 'score', 'table', 'widget']);
    for (const item of items) {
      expect(item.who).toBeTruthy();
      expect(item.outcome).toBeTruthy();
    }
    expect(items[2].body).toContain('Beta');
  });

  it('quotes the principle over the live photo', () => {
    for (const locale of ['de', 'en', 'nl']) {
      const { band } = JSON.parse(read(`src/i18n/${locale}.json`)).home;
      expect(band.quote.endsWith(band.accent), locale).toBe(true);
    }
    const home = read('src/components/HomePage.astro');
    expect(home).toContain('quote-band.webp');
    expect(home).toContain('home.band.quote');
    expect(home).not.toContain('copy.pages.live.title');
  });

  it('shows three open-source cards', () => {
    for (const locale of ['de', 'en', 'nl']) {
      expect(JSON.parse(read(`src/i18n/${locale}.json`)).home.openSource.cards, locale).toHaveLength(3);
    }
  });

  it('names the leagues, not counts', () => {
    const { stats } = JSON.parse(read('src/i18n/de.json')).home.reference;
    expect(stats.map((stat: { value: string }) => stat.value)).toEqual(['DFFL', 'DFFL2', 'Jugend']);
    for (const stat of stats) expect(stat.value).not.toMatch(/^\d/);
    expect(read('src/components/HomePage.astro')).toContain('reference-section');
  });
});
