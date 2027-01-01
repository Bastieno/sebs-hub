import type { Day, DayDate } from './lib/schedule.ts'

// Which home page people see.
//
// The neon sign page shows every day, except on the days listed here, when the
// power cut page shows instead. Days change at midnight in Nigeria.

// Every week, on these days:
export const powerCutDays: Day[] = ['Friday']

// Only on these dates, written year-month-day, for example ['2027-01-20']:
export const powerCutDates: DayDate[] = []
