'use client'

import { useState } from 'react'

const sources = ['Solar', 'Grid', 'Generator'] as const
type Source = (typeof sources)[number]

// Three supplies feed one desk. Switch any of them off and the lamp stays on
// as long as one is left.
export default function Supply() {
  const [live, setLive] = useState<Record<Source, boolean>>({ Solar: true, Grid: true, Generator: true })
  const left = sources.filter((s) => live[s])
  const message =
    left.length === 3
      ? 'All three are ready. Switch one off.'
      : left.length === 0
        ? 'All three at once. That’s what it takes.'
        : `${left.join(' and ')} ${left.length > 1 ? 'are' : 'is'} still there. The lamp hasn’t moved.`

  return (
    <div className="supply" data-lit={left.length > 0}>
      <div className="supply-switches">
        {sources.map((s) => (
          <button
            key={s}
            type="button"
            className="power"
            role="switch"
            aria-checked={live[s]}
            onClick={() => setLive({ ...live, [s]: !live[s] })}
          >
            <i aria-hidden="true" />
            <span>{s}</span>
          </button>
        ))}
      </div>
      <svg viewBox="0 0 600 440" aria-hidden="true">
        <g data-live={live.Solar}>
          <path d="M44 104L66 40H156L134 104ZM74 104L96 40M104 104L126 40M55 72H145M89 104V128" />
          <path className="wire" d="M89 128V190Q89 206 105 206H284Q300 206 300 222V262" />
        </g>
        <g data-live={live.Grid}>
          <path d="M300 128V26M262 44H338M270 66H330M268 44V34M332 44V34M276 66V57M324 66V57" />
          <path className="wire" d="M300 128V262" />
        </g>
        <g data-live={live.Generator}>
          <path d="M456 60H566V118H456ZM456 60V46H566V60M470 118V128M552 118V128M474 78H506M474 90H506M474 102H506" />
          <circle cx="538" cy="89" r="14" />
          <path className="wire" d="M511 128V190Q511 206 495 206H316Q300 206 300 222V262" />
        </g>
        <g data-live={left.length > 0}>
          <path className="wire" d="M300 262V388" />
          <path className="shade" d="M178 296H234L252 344H160Z" />
          <path d="M206 344V388M184 388H228" />
          <path d="M358 388L348 330H434L444 388Z" />
          <path className="screen" d="M358 339H426L433 379H365Z" />
        </g>
        <path className="desk" d="M96 388H504M128 388V436M472 388V436" />
      </svg>
      <p aria-live="polite">{message}</p>
    </div>
  )
}
