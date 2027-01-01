import { useId } from 'react'

// The neon sign on the big table's wall, redrawn letter by letter as tubes.
// Each letter is an outline 200 units high, as on the real sign.
const letters: Record<string, [number, string]> = {
  T: [110, 'M0 0H110V40H74V200H36V40H0Z'],
  H: [112, 'M0 0H38V78H74V0H112V200H74V118H38V200H0Z'],
  I: [38, 'M0 0H38V200H0Z'],
  S: [112, 'M112 62V54C112 18 90 0 56 0C22 0 0 20 0 56C0 88 20 102 46 114C66 123 74 130 74 146C74 158 67 164 56 164C45 164 38 157 38 144V134H0V144C0 180 22 200 56 200C92 200 112 180 112 144C112 110 92 96 66 84C46 75 38 68 38 54C38 42 45 36 56 36C67 36 74 43 74 54V62Z'],
  M: [140, 'M0 0H40L70 96L100 0H140V200H104V92L82 164H58L36 92V200H0Z'],
  // On the real sign the U is raised, with a bar under it.
  U: [96, 'M0 0H34V78C34 90 39 96 48 96C57 96 62 90 62 78V0H96V80C96 112 78 128 48 128C18 128 0 112 0 80ZM6 162H90Q96 162 96 168V194Q96 200 90 200H6Q0 200 0 194V168Q0 162 6 162Z'],
  B: [112, 'M0 0H58C90 0 108 18 108 48C108 72 98 86 84 94C102 102 112 118 112 144C112 180 92 200 58 200H0ZM38 38H54C64 38 70 44 70 56C70 70 64 78 52 78H38ZM38 114H54C68 114 74 122 74 138C74 154 67 162 54 162H38Z'],
  E: [100, 'M0 0H100V38H38V80H92V118H38V162H100V200H0Z'],
  P: [112, 'M0 0H56C92 0 112 22 112 62C112 102 92 124 56 124H38V200H0ZM38 38H52C66 38 74 46 74 62C74 78 66 86 52 86H38Z'],
  L: [94, 'M0 0H38V162H94V200H0Z'],
  A: [128, 'M36 30C40 8 50 0 64 0C78 0 88 8 92 30L128 200H92L85 160H43L36 200H0ZM64 52L78 124H50Z'],
  C: [112, 'M112 74H74V58C74 44 68 36 56 36C44 36 38 44 38 58V142C38 156 44 164 56 164C68 164 74 156 74 142V126H112V144C112 180 92 200 56 200C20 200 0 180 0 144V56C0 20 20 0 56 0C92 0 112 20 112 56Z'],
}

const GAP = 24
const SPACE = 62
const widthOf = (word: string) =>
  [...word].reduce((sum, c) => sum + letters[c][0] + GAP, -GAP)

// Safari ignores a CSS blur on part of a drawing, so the glow is an SVG filter.
const Glow = ({ id }: { id: string }) => (
  <filter id={id} x="-40%" y="-40%" width="180%" height="180%">
    <feGaussianBlur stdDeviation="15" />
  </filter>
)

function Tubes({ word, x = 0, y = 0, lit, glow }: { word: string; x?: number; y?: number; lit: boolean; glow: string }) {
  let at = x
  const shapes = [...word].map((c, i) => {
    const left = at
    at += letters[c][0] + GAP
    return <path key={i} d={letters[c][1]} transform={`translate(${left} ${y})`} />
  })
  return (
    <g className="tubes" data-lit={lit}>
      <g className="tube-halo" filter={`url(#${glow})`}>{shapes}</g>
      <g className="tube">{shapes}</g>
      <g className="tube-core">{shapes}</g>
    </g>
  )
}

export function NeonWord({ word, lit }: { word: string; lit: boolean }) {
  const glow = useId()
  return (
    <svg className="neon" viewBox={`-20 -20 ${widthOf(word) + 40} 240`} aria-hidden="true">
      <Glow id={glow} />
      <Tubes word={word} lit={lit} glow={glow} />
    </svg>
  )
}

// The whole sign. `lit` is how many of its five words are on.
export function NeonSign({ lit = 5, stacked = false }: { lit?: number; stacked?: boolean }) {
  const glow = useId()
  const rows = stacked ? [['THIS'], ['MUST'], ['BE THE'], ['PLACE']] : [['THIS MUST'], ['BE THE PLACE']]
  const lines = rows.map(([line]) => line.split(' '))
  const widths = lines.map(
    (line) => line.reduce((sum, w) => sum + widthOf(w) + SPACE, -SPACE),
  )
  const width = Math.max(...widths)
  let count = 0
  return (
    <svg
      className="neon"
      viewBox={`-24 -24 ${width + 48} ${lines.length * 272 - 72 + 48}`}
      role="img"
      aria-label="Neon sign: This must be the place"
    >
      <Glow id={glow} />
      {lines.map((line, row) => {
        // The real sign's first row sits to the right, with two long tubes beside it.
        let x = stacked ? 0 : width - widths[row]
        const y = row * 272
        const start = x
        return (
          <g key={row}>
            {start > 120 && (
              <path className="tube-rail" d={`M0 ${y + 78}H${start - 46}M0 ${y + 112}H${start - 70}`} />
            )}
            {line.map((word) => {
              const at = x
              x += widthOf(word) + SPACE
              return <Tubes key={word} word={word} x={at} y={y} lit={count++ < lit} glow={glow} />
            })}
          </g>
        )
      })}
    </svg>
  )
}
