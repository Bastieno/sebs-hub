import { NextResponse, type NextRequest } from 'next/server'
import { homePage } from './lib/schedule'
import { neonSignDates, neonSignDays } from './settings'

// The address stays as / whichever page is showing.
export function middleware(request: NextRequest) {
  const url = request.nextUrl.clone()
  url.pathname = homePage(new Date(), neonSignDays, neonSignDates)
  return NextResponse.rewrite(url)
}

export const config = { matcher: '/' }
