import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const read = (path: string) => readFileSync(resolve(process.cwd(), path), 'utf8');

describe('brand assets', () => {
  it('ships the logo-sheet mark', () => {
    expect(read('public/logo-ball-swoosh.svg')).toBe(read('design-reference/logo-ball-swoosh.svg'));
  });

  it('ships the two-tone wordmark', () => {
    const dark = read('public/logo-wordmark-dark.svg');
    const light = read('public/logo-wordmark-light.svg');
    expect(dark).toContain('fill="#16294B"');
    expect(dark).toContain('fill="#FF8A00"');
    expect(light).toContain('fill="#F3EEE2"');
    expect(light).toContain('fill="#FF8A00"');
    for (const svg of [dark, light]) expect(svg).not.toContain('#0A2118');
  });
});
