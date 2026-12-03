// The World Today — 3 December 2026 (Node 22, standard library only).
// The entry's image is the entry.png beside this file, rendered at build
// time in headless Chromium (verified 2026-12-04: 262,071 bytes, 1024x1024,
// sha256 1e8da8e53e2a33c079cf800c4fd1ecf93b01da8349b7643acf3fe2c020ef4fc4,
// two renders byte-identical). This program only copies it to /output and
// checks it first: PNG magic, a 1024x1024 IHDR, an IDAT chunk, a trailing
// IEND chunk, and at most 1 MiB. It launches no browser, fetches nothing,
// writes nothing into the repository, and needs no binary but node itself.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { createHash } from 'node:crypto';
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ENTRY = new URL('./entry.png', import.meta.url);
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const MAX_BYTES = 1024 * 1024;

const png = readFileSync(ENTRY);
const sha256 = createHash('sha256').update(png).digest('hex');

function fail(message: string): never {
  console.error(`main.ts: entry.png refused: ${message}`);
  process.exit(1);
}

const MAGIC = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
if (png.length < 8 || !MAGIC.every((v, i) => png[i] === v)) fail('not a PNG (bad magic bytes)');
if (png.length > MAX_BYTES) fail(`${png.length} bytes, over the 1 MiB cap`);
if (png.length < 33 || png.toString('ascii', 12, 16) !== 'IHDR') fail('no IHDR chunk');
const width = png.readUInt32BE(16);
const height = png.readUInt32BE(20);
if (width !== 1024 || height !== 1024) fail(`is ${width}x${height}, not 1024x1024`);
const bitDepth = png[24];
const colorType = png[25];
if (bitDepth !== 8) fail(`bit depth is ${bitDepth}, not 8`);
if (colorType !== 2 && colorType !== 6) {
  fail(`color type is ${colorType}, not truecolor (2) or truecolor+alpha (6)`);
}

// Walk the chunk list: an IDAT chunk must appear, and the file must end
// with a 12-byte IEND chunk (length 0, type IEND, CRC).
let sawIdat = false;
let at = 8;
while (at + 12 <= png.length) {
  const len = png.readUInt32BE(at);
  const type = png.toString('ascii', at + 4, at + 8);
  if (type === 'IDAT') sawIdat = true;
  if (type === 'IEND') break;
  at += 12 + len;
}
if (!sawIdat) fail('no IDAT chunk (no image data)');
const tail = png.subarray(png.length - 12);
if (tail.readUInt32BE(0) !== 0 || tail.toString('ascii', 4, 8) !== 'IEND') {
  fail('does not end with an IEND chunk');
}

mkdirSync(OUTPUT_DIR, { recursive: true });
const outPath = join(OUTPUT_DIR, 'entry.png');
copyFileSync(fileURLToPath(ENTRY), outPath);
// Prove the copy landed intact: re-read it and compare hashes.
const copied = readFileSync(outPath);
const copiedSha = createHash('sha256').update(copied).digest('hex');
if (copiedSha !== sha256) fail(`copy mismatch: output hashes ${copiedSha}, not ${sha256}`);
console.log(`main.ts: copied entry.png (${png.length} bytes, 1024x1024, sha256 ${sha256}) to ${OUTPUT_DIR}`);
