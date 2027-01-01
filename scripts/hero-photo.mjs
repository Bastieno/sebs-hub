// Replaces the power cut hero with two real photos of the front, taken from the
// same spot: one by day, one at night with the sign on.
// Usage: node scripts/hero-photo.mjs day.jpg night.jpg
import sharp from 'sharp'
import { fileURLToPath } from 'node:url'

export async function heroPhotos(day, night) {
  for (const [name, photo] of Object.entries({ day, night }))
    for (const w of [1000, 2000])
      await sharp(photo).rotate().resize({ width: w, withoutEnlargement: true })
        .webp({ quality: 78 }).toFile(`public/photos/hero-${name}-${w}.webp`)
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [day, night] = process.argv.slice(2)
  if (!day || !night) throw new Error('Pass the day photo, then the night photo')
  await heroPhotos(day, night)
}
