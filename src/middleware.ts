import { NextResponse, type NextRequest } from 'next/server'
import { homePage } from './lib/schedule'
import { powerCutDates, powerCutDays } from './settings'

// The address stays as / whichever page is showing.
export function middleware(request: NextRequest) {
  const url = request.nextUrl.clone()
  url.pathname = homePage(new Date(), powerCutDays, powerCutDates)
  return NextResponse.rewrite(url)
}

export const config = { matcher: '/' }
