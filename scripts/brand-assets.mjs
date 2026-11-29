// Generates icon sizes and the social image from the brand sources. Run: node scripts/brand-assets.mjs <icon.png>
import sharp from 'sharp'
const icon = process.argv[2]
const out = new URL('../public/', import.meta.url).pathname
await sharp(icon).resize(512, 512).png({ compressionLevel: 9 }).toFile(out + 'assets/brand/inku-icon-512.png')
await sharp(icon).resize(180, 180).png().toFile(out + 'apple-touch-icon.png')
await sharp(out + 'og-image.svg', { density: 144 }).resize(1200, 630).png().toFile(out + 'og-image.png')
console.log('brand assets written')
