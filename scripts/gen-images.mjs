// Generates raster icons + OG image from the SVG sources using sharp.
// Run once (and any time the source SVGs change): `node scripts/gen-images.mjs`
import sharp from 'sharp';
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const pub = join(root, 'public');
const favicon = join(pub, 'favicon.svg');
const ogSource = join(root, 'scripts', 'og-source.svg');

async function png(input, size, out, background) {
  let img = sharp(input, { density: 384 }).resize(size, size, {
    fit: 'contain',
    background: background || { r: 0, g: 0, b: 0, alpha: 0 },
  });
  if (background) img = img.flatten({ background });
  await img.png().toFile(join(pub, out));
  console.log('wrote', out);
}

async function ico() {
  const buf = await sharp(favicon, { density: 384 }).resize(32, 32).png().toBuffer();
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type: icon
  header.writeUInt16LE(1, 4); // count
  const dir = Buffer.alloc(16);
  dir.writeUInt8(32, 0); // width
  dir.writeUInt8(32, 1); // height
  dir.writeUInt8(0, 2); // palette
  dir.writeUInt8(0, 3); // reserved
  dir.writeUInt16LE(1, 4); // planes
  dir.writeUInt16LE(32, 6); // bpp
  dir.writeUInt32LE(buf.length, 8); // size
  dir.writeUInt32LE(22, 12); // offset
  writeFileSync(join(pub, 'favicon.ico'), Buffer.concat([header, dir, buf]));
  console.log('wrote favicon.ico');
}

const evergreen = { r: 18, g: 58, b: 52, alpha: 1 };

await sharp(readFileSync(ogSource), { density: 144 })
  .resize(1200, 630)
  .png()
  .toFile(join(pub, 'images', 'og-default.png'));
console.log('wrote images/og-default.png');

await png(favicon, 180, 'apple-touch-icon.png', evergreen);
await png(favicon, 192, 'icon-192.png');
await png(favicon, 512, 'icon-512.png');
await ico();

console.log('Done.');
