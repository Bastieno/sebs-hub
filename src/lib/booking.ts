import { contact, hourly, passes, plans } from '../content.ts'

export const naira = (n: number) => '₦' + n.toLocaleString('en-NG')

// 20 -> "8pm"
export const clock = (h: number) => {
  const hour = ((h % 24) + 24) % 24
  return `${hour % 12 || 12}${hour < 12 ? 'am' : 'pm'}`
}

// The hours from start up to end, going past midnight if needed.
// The same start and end means a full 24 hours.
export const hoursBetween = (start: number, end: number) => {
  const length = (end - start + 24) % 24 || 24
  return Array.from({ length }, (_, i) => (start + i) % 24)
}

type Cost = { price: number; label: string }

const join = (parts: string[]) =>
  parts.length < 3 ? parts.join(' and ') : `${parts.slice(0, -1).join(', ')} and ${parts.at(-1)}`

// The cheapest mix of passes and single hours that covers one visit. When two
// mixes cost the same, the one with more passes wins because it gives more time.
export function cheapestDay(start: number, end: number): Cost & { passNames: string[] } {
  const wanted = hoursBetween(start, end)
  let best = { price: Infinity, label: '', passNames: [] as string[] }
  for (let mask = 0; mask < 2 ** passes.length; mask++) {
    const picked = passes.filter((_, i) => mask & (1 << i))
    const covered = new Set(picked.flatMap((p) => hoursBetween(p.start, p.end)))
    const single = wanted.filter((h) => !covered.has(h)).length
    const price = picked.reduce((sum, p) => sum + p.price, 0) + single * hourly
    if (price < best.price || (price === best.price && picked.length > best.passNames.length)) {
      const names = picked.map((p) => p.name)
      const parts = names.length ? [`${join(names)} ${names.length > 1 ? 'passes' : 'pass'}`] : []
      if (single) parts.push(`${single} ${single > 1 ? 'hours' : 'hour'}`)
      best = { price, label: parts.join(' + '), passNames: names }
    }
  }
  return best
}

// The cheapest way to come for a number of days in a row: day passes, plans,
// or plans with a few day passes on top.
export function cheapest(start: number, end: number, days: number): Cost & { usesPlan: boolean } {
  const day = cheapestDay(start, end)
  let best = {
    price: day.price * days,
    label: days > 1 ? `${day.label}, ${days} days` : day.label,
    usesPlan: false,
  }
  const [week, half, month] = plans
  for (let m = 0; m <= Math.ceil(days / month.days); m++)
    for (let h = 0; h <= Math.ceil(days / half.days); h++)
      for (let w = 0; w <= Math.ceil(days / week.days); w++) {
        if (!(w + h + m)) continue
        const left = Math.max(0, days - w * week.days - h * half.days - m * month.days)
        const price = w * week.price + h * half.price + m * month.price + left * day.price
        // On a tie a plan wins, because it is open round the clock.
        if (price < best.price || (price === best.price && !best.usesPlan)) {
          const parts = ([[m, month], [h, half], [w, week]] as const)
            .filter(([count]) => count)
            .map(([count, plan]) => `${count} ${count > 1 ? plan.many : plan.one}`)
          if (left) parts.push(`${left} ${left > 1 ? 'days' : 'day'} (${day.label})`)
          best = { price, label: parts.join(' + '), usesPlan: true }
        }
      }
  return best
}

export const whatsapp = (message: string) =>
  `${contact.whatsapp}?text=${encodeURIComponent(message)}`
