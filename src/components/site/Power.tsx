'use client'

import { useSyncExternalStore } from 'react'

// The page's own mains switch. data-power="on" on <html> means the street has
// light; without it, light has been taken and only Seb's Hub is lit.
const listeners = new Set<() => void>()
const subscribe = (fn: () => void) => {
  listeners.add(fn)
  const watch = new MutationObserver(fn)
  watch.observe(document.documentElement, { attributeFilter: ['data-power'] })
  return () => {
    listeners.delete(fn)
    watch.disconnect()
  }
}
const isOn = () => document.documentElement.dataset.power === 'on'

// Runs before the first paint: start in daylight, then take the light once.
// Visitors who ask for less motion, or who arrive part-way down, skip this.
const opening = `(function(d){
if(matchMedia('(prefers-reduced-motion: reduce)').matches||location.hash||scrollY>50)return;
d.dataset.power='on';
window.__cut=setTimeout(function(){delete d.dataset.power},1900);
})(document.documentElement)`

export function PowerOpening() {
  return <script dangerouslySetInnerHTML={{ __html: opening }} />
}

export default function PowerSwitch() {
  const on = useSyncExternalStore(subscribe, isOn, () => false)
  return (
    <button
      type="button"
      className="power"
      role="switch"
      aria-checked={on}
      aria-label="Street power"
      onClick={() => {
        clearTimeout((window as { __cut?: number }).__cut)
        if (on) delete document.documentElement.dataset.power
        else document.documentElement.dataset.power = 'on'
      }}
    >
      <i aria-hidden="true" />
      <span>{on ? 'Take light' : 'Bring back light'}</span>
    </button>
  )
}
