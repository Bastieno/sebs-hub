export type Day = 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday'
export type DayDate = `${number}-${number}-${number}`

const lagos = { timeZone: 'Africa/Lagos' } as const

export function homePage(now: Date, days: Day[], dates: DayDate[]) {
  const day = now.toLocaleDateString('en-GB', { ...lagos, weekday: 'long' }) as Day
  const date = now.toLocaleDateString('en-CA', { ...lagos, year: 'numeric', month: '2-digit', day: '2-digit' })
  // Accept 2027-1-5 as well as 2027-01-05.
  const listed = dates.some((d) => d.split('-').map((n) => n.padStart(2, '0')).join('-') === date)
  return listed || days.includes(day) ? '/idea-1' : '/idea-2'
}
