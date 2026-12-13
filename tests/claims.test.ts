import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

// Phrases docs/claims.md excludes or does not list as publishable.
const excluded = [
  /offline/i,
  /zweite Wahrheit|second truth|tweede waarheid/i,
  /Netz wackelt/i,
  /all-in-one/i,
  /zero double/i,
  /Schweizer System|Swiss system|Zwitsers systeem/i,
  /Trikotnummer|jersey number|rugnummer/i,
  /Vorsaison|last season|vorig seizoen/i,
  /Rückgängig|with undo|ongedaan/i,
  /Reload/i,
];

describe('claim ledger', () => {
  it('keeps excluded claims out of every locale', () => {
    for (const locale of ['de', 'en', 'nl']) {
      const text = readFileSync(resolve(process.cwd(), `src/i18n/${locale}.json`), 'utf8');
      for (const pattern of excluded) expect(text, `${locale}: ${pattern}`).not.toMatch(pattern);
    }
  });
});
