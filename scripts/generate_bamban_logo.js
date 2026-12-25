#!/usr/bin/env node
'use strict';

/**
 * Generates original geometric civic branding for BetterBamban (Municipality of Bamban, Tarlac):
 * - Inspired by the bamban plant (Donax canniformis) twin geometric leaves, the Zambales Range
 *   foothills, and the Parua / Sacobia–Bamban River southern gateway of Tarlac.
 * - Palette: Civic navy (#0032a0) & heritage gold (#f2c91d).
 * - Strictly original geometric artwork (never copies or traces the official LGU Bamban seal).
 * - Outputs SVGs and a multi-resolution ICO (16x16, 32x32, 48x48) using Node built-ins only.
 */

const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const OUT_DIR = path.resolve(__dirname, '..', 'assets', 'images', 'logo');
fs.mkdirSync(OUT_DIR, { recursive: true });

const EMBLEM_MARK_INNER = `
  <defs>
    <linearGradient id="bamban-navy" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#002370" />
      <stop offset="100%" stop-color="#0032a0" />
    </linearGradient>
    <linearGradient id="bamban-gold" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#ffe055" />
      <stop offset="100%" stop-color="#f2c91d" />
    </linearGradient>
  </defs>
  <!-- Civic Shield Base -->
  <rect x="4" y="4" width="56" height="56" rx="14" fill="url(#bamban-navy)" />
  <rect x="6.5" y="6.5" width="51" height="51" rx="11.5" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="1.5" />
  <!-- Zambales Foothills Geometric Ridge -->
  <path d="M12 41 L24 27 L32 34 L42 23 L52 41 Z" fill="rgba(255,255,255,0.16)" />
  <!-- Stylized Bamban Plant (Donax canniformis) Twin Leaves & Central Stem -->
  <path d="M32 42 L32 16" stroke="url(#bamban-gold)" stroke-width="2.4" stroke-linecap="round" />
  <path d="M32 33 C23 30 18 23 18 16 C25 17 30 23 32 33 Z" fill="url(#bamban-gold)" />
  <path d="M32 33 C41 30 46 23 46 16 C39 17 34 23 32 33 Z" fill="url(#bamban-gold)" />
  <circle cx="32" cy="14" r="3" fill="#ffffff" />
  <!-- Parua / Sacobia-Bamban River Gateway Waves -->
  <path d="M13 46 Q22.5 41.5 32 46 T51 46" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" />
  <path d="M17 51.5 Q24.5 48 32 51.5 T47 51.5" fill="none" stroke="rgba(242,201,29,0.85)" stroke-width="2" stroke-linecap="round" />
`;

const faviconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64" role="img" aria-label="BetterBamban Civic Emblem">${EMBLEM_MARK_INNER}</svg>\n`;

const wordmarkDarkSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 64" width="300" height="64" role="img" aria-label="BetterBamban — Bamban, Tarlac">
  <g>${EMBLEM_MARK_INNER}</g>
  <text x="74" y="34" font-family="Inter, system-ui, -apple-system, Segoe UI, sans-serif" font-size="24" font-weight="800" fill="#0f172a" letter-spacing="-0.4">Better<tspan fill="#0032a0">Bamban</tspan></text>
  <text x="75" y="51" font-family="Inter, system-ui, -apple-system, Segoe UI, sans-serif" font-size="11.2" font-weight="600" fill="#475569" letter-spacing="0.8">BAMBAN, TARLAC · ZIP 2317</text>
</svg>\n`;

const wordmarkLightSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 64" width="300" height="64" role="img" aria-label="BetterBamban — Bamban, Tarlac">
  <g>${EMBLEM_MARK_INNER}</g>
  <text x="74" y="34" font-family="Inter, system-ui, -apple-system, Segoe UI, sans-serif" font-size="24" font-weight="800" fill="#ffffff" letter-spacing="-0.4">Better<tspan fill="#f2c91d">Bamban</tspan></text>
  <text x="75" y="51" font-family="Inter, system-ui, -apple-system, Segoe UI, sans-serif" font-size="11.2" font-weight="600" fill="#cbd5e1" letter-spacing="0.8">BAMBAN, TARLAC · ZIP 2317</text>
</svg>\n`;

fs.writeFileSync(path.join(OUT_DIR, 'favicon.svg'), faviconSvg, 'utf8');
fs.writeFileSync(path.join(OUT_DIR, 'logo-mark.svg'), faviconSvg, 'utf8');
fs.writeFileSync(path.join(OUT_DIR, 'logo-wordmark-dark.svg'), wordmarkDarkSvg, 'utf8');
fs.writeFileSync(path.join(OUT_DIR, 'logo-wordmark-light.svg'), wordmarkLightSvg, 'utf8');

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c ^= buf[i];
    for (let k = 0; k < 8; k++) {
      c = (c >>> 1) ^ (0xedb88320 & -(c & 1));
    }
  }
  return (c ^ 0xffffffff) >>> 0;
}

function pngChunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, 'ascii');
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
  return Buffer.concat([len, typeBuf, data, crcBuf]);
}

function encodePng(width, height, rgba) {
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const stride = width * 4;
  const raw = Buffer.alloc((stride + 1) * height);
  for (let y = 0; y < height; y++) {
    raw[y * (stride + 1)] = 0;
    rgba.copy(raw, y * (stride + 1) + 1, y * stride, (y + 1) * stride);
  }
  const compressed = zlib.deflateSync(raw, { level: 9 });
  return Buffer.concat([
    signature,
    pngChunk('IHDR', ihdr),
    pngChunk('IDAT', compressed),
    pngChunk('IEND', Buffer.alloc(0)),
  ]);
}

function renderEmblemPng(size) {
  const rgba = Buffer.alloc(size * size * 4);
  const s = size / 64;
  for (let py = 0; py < size; py++) {
    for (let px = 0; px < size; px++) {
      const x = (px + 0.5) / s;
      const y = (py + 0.5) / s;
      const idx = (py * size + px) * 4;

      // Rounded rect [4..60] with radius 14
      const rx = Math.max(0, Math.abs(x - 32) - 14);
      const ry = Math.max(0, Math.abs(y - 32) - 14);
      const dist = Math.hypot(rx, ry);
      if (dist > 14.5) {
        rgba[idx + 3] = 0;
        continue;
      }

      // Civic navy gradient (#002370 -> #0032a0)
      const t = Math.min(1, Math.max(0, (x + y) / 128));
      let r = 0;
      let g = Math.round(35 + (50 - 35) * t);
      let b = Math.round(112 + (160 - 112) * t);
      let a = dist > 13.5 ? Math.round((14.5 - dist) * 255) : 255;

      // Twin bamban leaves in gold (#f2c91d)
      const dx = Math.abs(x - 32);
      const dy = y - 24;
      const leafL = Math.hypot((dx - 8) / 8.5, (dy + dx * 0.45 - 3.5) / 5.5);
      if (leafL <= 1.0 && x >= 17 && x <= 47 && y >= 15 && y <= 34) {
        r = 242; g = 201; b = 29;
      }
      // Stem
      if (Math.abs(x - 32) <= 1.5 && y >= 16 && y <= 41) {
        r = 242; g = 201; b = 29;
      }
      // White crown dot
      if (Math.hypot(x - 32, y - 14) <= 3.1) {
        r = 255; g = 255; b = 255;
      }
      // River wave 1 (white)
      const w1 = 46 - 2.4 * Math.sin(((x - 13) / 38) * Math.PI * 2);
      if (x >= 13 && x <= 51 && Math.abs(y - w1) <= 1.6) {
        r = 255; g = 255; b = 255;
      }
      // River wave 2 (gold)
      const w2 = 51.5 - 1.8 * Math.sin(((x - 17) / 30) * Math.PI * 2);
      if (x >= 17 && x <= 47 && Math.abs(y - w2) <= 1.3) {
        r = 242; g = 201; b = 29;
      }

      rgba[idx] = r;
      rgba[idx + 1] = g;
      rgba[idx + 2] = b;
      rgba[idx + 3] = a;
    }
  }
  return encodePng(size, size, rgba);
}

function buildIco(sizes) {
  const images = sizes.map((sz) => ({ size: sz, data: renderEmblemPng(sz) }));
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);

  const entries = [];
  let offset = 6 + images.length * 16;
  for (const img of images) {
    const entry = Buffer.alloc(16);
    entry[0] = img.size >= 256 ? 0 : img.size;
    entry[1] = img.size >= 256 ? 0 : img.size;
    entry[2] = 0;
    entry[3] = 0;
    entry.writeUInt16LE(1, 4);
    entry.writeUInt16LE(32, 6);
    entry.writeUInt32LE(img.data.length, 8);
    entry.writeUInt32LE(offset, 12);
    offset += img.data.length;
    entries.push(entry);
  }
  return Buffer.concat([header, ...entries, ...images.map((i) => i.data)]);
}

const icoBuf = buildIco([16, 32, 48]);
fs.writeFileSync(path.join(OUT_DIR, 'favicon.ico'), icoBuf);

console.log('Generated BetterBamban emblem & favicons in', OUT_DIR);
for (const f of ['favicon.svg', 'logo-mark.svg', 'logo-wordmark-dark.svg', 'logo-wordmark-light.svg', 'favicon.ico']) {
  const st = fs.statSync(path.join(OUT_DIR, f));
  console.log(`  - ${f} (${st.size} bytes)`);
}
