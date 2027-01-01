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

// Runs before the first paint, so nothing flashes: a device in light mode starts
// with the light on, a device in dark mode starts with it taken.
const opening = `(function(d,light){
function match(){if(light.matches)d.dataset.power='on';else delete d.dataset.power}
match();light.addEventListener('change',match);
})(document.documentElement,matchMedia('(prefers-color-scheme: light)'))`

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
        if (on) delete document.documentElement.dataset.power
        else document.documentElement.dataset.power = 'on'
      }}
    >
      <i aria-hidden="true" />
      <span>{on ? 'Take light' : 'Bring back light'}</span>
    </button>
  )
}
