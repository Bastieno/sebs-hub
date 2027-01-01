const ratios = {
  'window-bar': [1800, 1299],
  'orange-sofa': [1800, 1195],
  'long-view': [1800, 1200],
  'big-table': [1800, 1200],
  'table-side': [1800, 1200],
  armchair: [1800, 1200],
} as const

export type PhotoName = keyof typeof ratios

export default function Photo({
  name,
  alt,
  sizes = '100vw',
  eager = false,
}: {
  name: PhotoName
  alt: string
  sizes?: string
  eager?: boolean
}) {
  const [width, height] = ratios[name]
  return (
    // next/image can't resize in a static export, so the sizes are made by
    // scripts/prepare-photos.mjs instead.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/photos/${name}-1800.webp`}
      srcSet={`/photos/${name}-800.webp 800w, /photos/${name}-1800.webp 1800w`}
      sizes={sizes}
      width={width}
      height={height}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
    />
  )
}
