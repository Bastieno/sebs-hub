'use client'

import { useRef, useState, type PointerEvent } from 'react'
import { hourly, passes, plans } from '@/content'
import { cheapest, cheapestDay, clock, hoursBetween, naira, whatsapp } from '@/lib/booking'

// The strip starts at 6am, when the night pass ends.
const halves = [6, 18].map((from) => Array.from({ length: 12 }, (_, i) => (from + i) % 24))
const strip = halves.flat()
const allHours = Array.from({ length: 24 }, (_, i) => i)

export default function HoursPicker() {
  const [start, setStart] = useState(20)
  const [end, setEnd] = useState(2)
  const [days, setDays] = useState(1)
  // Where a drag began, or the single hour that was just tapped.
  const anchor = useRef<number | null>(null)
  const dragging = useRef(false)

  const wanted = hoursBetween(start, end)
  const chosen = new Set(wanted)
  const best = cheapest(start, end, days)
  const day = cheapestDay(start, end)
  const byTheHour = wanted.length * hourly * days
  const saving = byTheHour - best.price

  const select = (a: number, b: number) => {
    const [from, to] = a < b ? [a, b] : [b, a]
    setStart(strip[from])
    setEnd((strip[to] + 1) % 24)
  }
  const cellAt = (e: PointerEvent) => {
    const cell = document.elementFromPoint(e.clientX, e.clientY)?.closest<HTMLElement>('[data-cell]')
    return cell ? Number(cell.dataset.cell) : null
  }
  const down = (e: PointerEvent) => {
    const cell = cellAt(e)
    if (cell === null) return
    dragging.current = true
    // A second tap stretches the choice from the first tapped hour.
    if (anchor.current !== null && wanted.length === 1) select(anchor.current, cell)
    else select(cell, cell)
    anchor.current = anchor.current !== null && wanted.length === 1 ? anchor.current : cell
  }
  const move = (e: PointerEvent) => {
    if (!dragging.current || anchor.current === null) return
    const cell = cellAt(e)
    if (cell !== null) select(anchor.current, cell)
  }
  const up = () => {
    dragging.current = false
  }

  const until = passes.find((p) => p.name === day.passNames.at(-1))?.end
  const why = best.usesPlan
    ? `It’s open round the clock, so you can come at other times too.`
    : day.passNames.length && until !== end && !day.label.includes('hour')
      ? `You can stay until ${clock(until!)}.`
      : ''

  const message = `Hello Seb's Hub, I'd like to book: ${best.label} (${naira(best.price)}). I plan to work ${clock(start)} to ${clock(end)}. My start date is: `

  return (
    <div className="picker">
      <p className="picker-ask">
        I want to work from{' '}
        <select aria-label="Start time" value={start} onChange={(e) => setStart(Number(e.target.value))}>
          {allHours.map((h) => (
            <option key={h} value={h}>{clock(h)}</option>
          ))}
        </select>{' '}
        to{' '}
        <select aria-label="End time" value={end} onChange={(e) => setEnd(Number(e.target.value))}>
          {allHours.map((h) => (
            <option key={h} value={h}>{clock(h)}</option>
          ))}
        </select>{' '}
        for{' '}
        <select aria-label="Number of days" value={days} onChange={(e) => setDays(Number(e.target.value))}>
          {Array.from({ length: plans[2].days }, (_, i) => i + 1).map((d) => (
            <option key={d} value={d}>{d === 1 ? '1 day' : `${d} days`}</option>
          ))}
        </select>
      </p>

      <div
        className="strip"
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
        onPointerLeave={up}
      >
        {halves.map((half, row) => (
          <div className="strip-half" key={row}>
            {half.map((h, i) => (
              <span
                key={h}
                className="strip-hour"
                data-cell={row * 12 + i}
                data-on={chosen.has(h)}
                aria-hidden="true"
              >
                {i % 3 === 0 && <small>{clock(h)}</small>}
              </span>
            ))}
            {passes
              .filter((p) => half.includes(p.start))
              .map((p) => (
                <button
                  key={p.name}
                  type="button"
                  className="strip-pass"
                  style={{ gridColumn: `${half.indexOf(p.start) + 1} / span ${hoursBetween(p.start, p.end).length}` }}
                  aria-pressed={start === p.start && end === p.end}
                  onPointerDown={(e) => e.stopPropagation()}
                  onClick={() => {
                    anchor.current = null
                    setStart(p.start)
                    setEnd(p.end)
                  }}
                >
                  {p.name} <span>{naira(p.price)}</span>
                </button>
              ))}
          </div>
        ))}
      </div>

      <div className="answer">
        <div aria-live="polite">
          <p className="answer-price">{naira(best.price)}</p>
          <p className="answer-what">{best.label}</p>
          <p className="answer-why">
            {saving > 0
              ? `By the hour that would be ${naira(byTheHour)}. `
              : day.passNames.length
                ? 'The same price as paying by the hour, with more time. '
                : `${naira(hourly)} an hour. `}
            {why}
          </p>
        </div>
        <a className="button" href={whatsapp(message)} target="_blank" rel="noopener noreferrer">
          Book on WhatsApp
        </a>
      </div>

      <ul className="plans">
        {plans.map((plan) => (
          <li key={plan.name}>
            <strong>{plan.name}</strong>
            <span>
              {plan.name === 'Monthly' ? 'A full month' : `${plan.days} days`}, round the clock
              {plan.extra && <em>{plan.extra}</em>}
            </span>
            <b>{naira(plan.price)}</b>
          </li>
        ))}
      </ul>
    </div>
  )
}
