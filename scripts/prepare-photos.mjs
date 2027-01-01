// Makes the web copies of the photos in public/photos, the lit-sign version of
// the front, and the logo with a transparent background.
// Usage: node scripts/prepare-photos.mjs "<folder that holds 1-Branding and 3-Photos>"
import sharp from 'sharp'
import path from 'node:path'

const source = process.argv[2]
if (!source) throw new Error('Pass the folder that holds 1-Branding and 3-Photos')
const photo = (...p) => path.join(source, '3-Photos', ...p)
const out = (name) => path.join('public/photos', name)
const SIZES = [800, 1800]
// Parts of a photo to keep, as left, top, width and height in pixels.
const crops = { 'long-view': { left: 1640, top: 1000, width: 2200, height: 1467 } }

const photos = {
  'window-bar': photo('Interior-Members-Working', 'DSC_7892.JPG'),
  'orange-sofa': photo('Interior-Members-Working', 'DSC_7910.JPG'),
  'long-view': photo('Interior-Members-Working', 'DSC_7933.JPG'),
  'big-table': photo('Interior-Members-Working', 'DSC_7954.JPG'),
  'table-side': photo('Interior-Members-Working', 'DSC_7955.JPG'),
  armchair: photo('Interior-Members-Working', 'DSC_7958.JPG'),
}
for (const [name, file] of Object.entries(photos))
  for (const w of SIZES)
    await (crops[name] ? sharp(file).extract(crops[name]) : sharp(file).rotate())
      .resize(w).webp({ quality: 74 }).toFile(out(`${name}-${w}.webp`))

// The front, by day and after a power cut. The dark version is an edit of the
// daytime photo: replace it with a real night photo when there is one.
const W = 2000
const { data, info } = await sharp(photo('Exterior', 'DSC_8014.JPG'))
  .rotate().resize(W).removeAlpha().raw().toBuffer({ resolveWithObject: true })
const H = info.height
const dark = Buffer.alloc(W * H * 3)
const lit = Buffer.alloc(W * H * 4)
for (let y = 0; y < H; y++)
  for (let x = 0; x < W; x++) {
    const i = (y * W + x) * 3
    const j = (y * W + x) * 4
    const [r, g, b] = [data[i], data[i + 1], data[i + 2]]
    const light = (0.3 * r + 0.59 * g + 0.11 * b) / 255
    const d = light ** 1.5
    dark[i] = 9 + d * 24
    dark[i + 1] = 11 + d * 30
    dark[i + 2] = 16 + d * 44
    const onSign = x > 950 && x < 1430 && y > 215 && y < 460
    const onLamp = x > 412 && x < 520 && y > 462 && y < 550 && light > 0.45
    if (onSign) {
      const yellow = Math.max(0, Math.min(1, ((r + g) / 2 - b - 40) / 60))
      lit[j] = Math.min(255, r * 1.12)
      lit[j + 1] = Math.min(226, g * 1.12)
      lit[j + 2] = b * 0.7
      lit[j + 3] = yellow * 255
    } else if (onLamp) {
      lit[j] = 255
      lit[j + 1] = 218
      lit[j + 2] = 160
      lit[j + 3] = Math.min(255, (light - 0.45) * 600)
    }
  }
const glow = await sharp(lit, { raw: { width: W, height: H, channels: 4 } }).png().toBuffer()
const wide = await sharp(glow).blur(60).png().toBuffer()
const near = await sharp(glow).blur(14).png().toBuffer()
const night = await sharp(dark, { raw: { width: W, height: H, channels: 3 } })
  .composite([
    { input: wide, blend: 'screen' },
    { input: wide, blend: 'screen' },
    { input: near, blend: 'screen' },
    { input: glow },
  ])
  .png().toBuffer()
for (const w of [1000, W]) {
  await sharp(data, { raw: info }).resize(w).webp({ quality: 76 }).toFile(out(`front-day-${w}.webp`))
  await sharp(night).resize(w).webp({ quality: 80 }).toFile(out(`front-night-${w}.webp`))
}

// Logo: yellow on black becomes a shape we can colour with CSS.
const logo = await sharp(path.join(source, '1-Branding', 'sebs-logo.jpeg'))
  .extract({ left: 196, top: 176, width: 248, height: 224 })
  .resize(744).greyscale().normalise().raw().toBuffer({ resolveWithObject: true })
const shape = Buffer.alloc(logo.info.width * logo.info.height * 4)
for (let k = 0; k < logo.info.width * logo.info.height; k++)
  shape[k * 4 + 3] = Math.max(0, Math.min(255, (logo.data[k * logo.info.channels] - 70) * 1.9))
await sharp(shape, { raw: { width: logo.info.width, height: logo.info.height, channels: 4 } })
  .resize(372).webp({ lossless: true }).toFile(out('logo.webp'))
