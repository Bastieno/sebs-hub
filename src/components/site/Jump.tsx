'use client'

import { useEffect } from 'react'

// Links within the page glide to nearby sections and fade to distant ones, so
// a long jump doesn't race past everything in between.
export default function Jump() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]')
      if (!link || e.metaKey || e.ctrlKey || e.shiftKey) return
      const target = document.getElementById(link.hash.slice(1))
      if (!target) return
      e.preventDefault()
      const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
      const near = Math.abs(target.getBoundingClientRect().top) < innerHeight * 1.5
      const go = (behavior: ScrollBehavior) => {
        target.scrollIntoView({ behavior })
        target.focus({ preventScroll: true })
      }
      history.pushState(null, '', link.hash)
      if (calm) return go('instant')
      if (near) return go('smooth')
      const page = document.querySelector<HTMLElement>('.site')!
      page.animate({ opacity: [1, 0] }, { duration: 160, easing: 'ease-in' }).onfinish = () => {
        go('instant')
        page.animate({ opacity: [0, 1] }, { duration: 260, easing: 'ease-out' })
      }
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])
  return null
}
