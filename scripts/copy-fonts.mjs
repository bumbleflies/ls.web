import { copyFile, mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';

const output = resolve('public/fonts');
await mkdir(output, { recursive: true });
const fonts = [
  ['@fontsource-variable/archivo/files/archivo-latin-wght-normal.woff2', 'archivo-latin.woff2'],
  ['@fontsource/instrument-serif/files/instrument-serif-latin-400-normal.woff2', 'instrument-serif-latin.woff2'],
  ['@fontsource/instrument-serif/files/instrument-serif-latin-400-italic.woff2', 'instrument-serif-italic-latin.woff2'],
  ['@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2', 'ibm-plex-mono-latin.woff2'],
  ['@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-500-normal.woff2', 'ibm-plex-mono-500-latin.woff2'],
  ['@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-600-normal.woff2', 'ibm-plex-mono-600-latin.woff2'],
  ['@fontsource/inter/files/inter-latin-400-normal.woff2', 'inter-latin.woff2'],
  ['@fontsource/inter/files/inter-latin-500-normal.woff2', 'inter-500-latin.woff2'],
  ['@fontsource/inter/files/inter-latin-600-normal.woff2', 'inter-600-latin.woff2'],
];
for (const [source, destination] of fonts) {
  await copyFile(resolve('node_modules', source), resolve(output, destination));
}
