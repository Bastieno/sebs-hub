'use client'

import { useEffect, useRef, useState } from 'react'
import { NeonSign, NeonWord } from './Neon'

const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches

// The whole sign. Its words light one after another each time it comes into view.
export function LightingSign({ heading = false }: { heading?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const [lit, setLit] = useState(0)
  useEffect(() => {
    let timers: ReturnType<typeof setTimeout>[] = []
    const watch = new IntersectionObserver(
      ([entry]) => {
        timers.forEach(clearTimeout)
        timers = []
        if (!entry.isIntersecting) setLit(0)
        else if (calm()) setLit(5)
        else timers = [1, 2, 3, 4, 5].map((n) => setTimeout(() => setLit(n), 250 + n * 320))
      },
      { threshold: 0.3 },
    )
    watch.observe(ref.current!)
    return () => {
      watch.disconnect()
      timers.forEach(clearTimeout)
    }
  }, [])
  const Tag = heading ? 'h1' : 'div'
  return (
    <div ref={ref} className="lighting-sign">
      <Tag>
        <span className="sign-wide"><NeonSign lit={lit} /></span>
        <span className="sign-tall"><NeonSign lit={lit} stacked /></span>
      </Tag>
    </div>
  )
}

// One word of the sign, lit while the section it belongs to is being read.
export function SectionWord({ word }: { word: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [lit, setLit] = useState(false)
  useEffect(() => {
    const section = ref.current!.closest('section')!
    const watch = new IntersectionObserver(([entry]) => setLit(entry.isIntersecting), {
      rootMargin: '-38% 0px -38% 0px',
    })
    watch.observe(section)
    return () => watch.disconnect()
  }, [])
  return (
    <div ref={ref} className={`word word-${word.toLowerCase()}`}>
      <NeonWord word={word} lit={lit} />
    </div>
  )
}

const stops = [
  ['THIS', 'this', 'This: what it is'],
  ['MUST', 'must', 'Must: power'],
  ['BE', 'be', 'Be: hours and prices'],
  ['THE', 'the', 'The: the room'],
  ['PLACE', 'place', 'Place: find us'],
] as const

// The sign again, small, as the menu. It fills up as you go down the page.
export function SignMenu() {
  const [at, setAt] = useState(-1)
  useEffect(() => {
    const update = () => {
      let now = -1
      stops.forEach(([, id], i) => {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top < innerHeight * 0.55) now = i
      })
      setAt(now)
    }
    update()
    addEventListener('scroll', update, { passive: true })
    addEventListener('resize', update)
    return () => {
      removeEventListener('scroll', update)
      removeEventListener('resize', update)
    }
  }, [])
  return (
    <nav aria-label="Main" className="sign-menu">
      {stops.map(([word, id, label], i) => (
        <a key={id} href={`#${id}`} aria-label={label} title={label.split(': ')[1]} aria-current={i === at || undefined}>
          <NeonWord word={word} lit={i <= at} />
        </a>
      ))}
    </nav>
  )
}
