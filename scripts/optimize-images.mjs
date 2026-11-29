// Converts PNG/JPG in public/assets/screenshots to WebP (quality 82). Run: npm run images
import sharp from 'sharp'
import { readdirSync } from 'node:fs'
import { join, parse } from 'node:path'
const dir = new URL('../public/assets/screenshots/', import.meta.url).pathname
for (const f of readdirSync(dir)) {
  const { name, ext } = parse(f)
  if (!['.png', '.jpg', '.jpeg'].includes(ext.toLowerCase())) continue
  await sharp(join(dir, f)).resize({ width: 1170, withoutEnlargement: true }).webp({ quality: 82 }).toFile(join(dir, name + '.webp'))
  console.log('converted', f)
}
