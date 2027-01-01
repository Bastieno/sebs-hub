// Makes the web copies of the photos in public/photos, a stand-in pair for the
// power cut hero, and the logo with a transparent background.
// Usage: node scripts/prepare-photos.mjs "<folder that holds 1-Branding and 3-Photos>"
import sharp from 'sharp'
import path from 'node:path'
import { heroPhotos } from './hero-photo.mjs'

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

for (const w of [1000, 2000])
  await sharp(photo('Exterior', 'DSC_8014.JPG')).rotate().resize(w).webp({ quality: 76 }).toFile(out(`front-day-${w}.webp`))

// The power cut hero needs the same view by day and by night. Until there is a
// real night photo, the dark one is an edit of the daytime one. Once there are
// two real photos, use scripts/hero-photo.mjs and delete this part.
const front = await sharp(photo('Exterior', 'hub-front-view-2.png'))
  .extract({ left: 6, top: 0, width: 1488, height: 890 }).removeAlpha().png().toBuffer()
const plates = [
  { left: 1202, top: 615, width: 56, height: 33 },
  { left: 68, top: 581, width: 38, height: 20 },
]
const { data, info } = await sharp(front)
  .composite(await Promise.all(plates.map(async (p) => ({
    input: await sharp(front).extract(p).blur(7).toBuffer(), left: p.left, top: p.top,
  }))))
  .raw().toBuffer({ resolveWithObject: true })
const { width: W, height: H, channels: C } = info
const dark = Buffer.alloc(W * H * 3)
const lit = Buffer.alloc(W * H * 4)
for (let y = 0; y < H; y++)
  for (let x = 0; x < W; x++) {
    const i = (y * W + x) * C
    const j = (y * W + x) * 4
    const light = (0.3 * data[i] + 0.59 * data[i + 1] + 0.11 * data[i + 2]) / 255
    const d = light ** 1.5
    const k = (y * W + x) * 3
    dark[k] = 9 + d * 24
    dark[k + 1] = 11 + d * 30
    dark[k + 2] = 16 + d * 44
    const onSign = x > 551 && x < 851 && y > 288 && y < 335 && !(x > 838 && y > 320)
    const onLamp = x > 1090 && x < 1118 && y > 380 && y < 406 && light > 0.55
    if (onSign) lit.set([255, 204, 20, Math.max(0, Math.min(1, (light - 0.5) / 0.14)) * 255], j)
    else if (onLamp) lit.set([255, 218, 160, Math.min(255, (light - 0.55) * 700)], j)
  }
const glow = await sharp(lit, { raw: { width: W, height: H, channels: 4 } }).png().toBuffer()
const wide = await sharp(glow).blur(36).png().toBuffer()
const near = await sharp(glow).blur(8).png().toBuffer()
const night = await sharp(dark, { raw: { width: W, height: H, channels: 3 } })
  .composite([
    { input: wide, blend: 'screen' },
    { input: wide, blend: 'screen' },
    { input: near, blend: 'screen' },
    { input: glow },
  ])
  .png().toBuffer()
const day = await sharp(data, { raw: info }).png().toBuffer()
await heroPhotos(day, night)

// Logo: yellow on black becomes a shape we can colour with CSS.
const logo = await sharp(path.join(source, '1-Branding', 'sebs-logo.jpeg'))
  .extract({ left: 196, top: 176, width: 248, height: 224 })
  .resize(744).greyscale().normalise().raw().toBuffer({ resolveWithObject: true })
const shape = Buffer.alloc(logo.info.width * logo.info.height * 4)
for (let k = 0; k < logo.info.width * logo.info.height; k++)
  shape[k * 4 + 3] = Math.max(0, Math.min(255, (logo.data[k * logo.info.channels] - 70) * 1.9))
await sharp(shape, { raw: { width: logo.info.width, height: logo.info.height, channels: 4 } })
  .resize(372).webp({ lossless: true }).toFile(out('logo.webp'))
