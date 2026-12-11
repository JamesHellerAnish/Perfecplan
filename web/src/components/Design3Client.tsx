'use client'

/**
 * Site-wide client behaviour for the Atelier design.
 *
 * The redesign keeps motion to the hover slides in CSS, so the old preloader,
 * floating petals, scroll reveal, count-ups, scroll progress and back-to-top
 * button are gone. What is left is the phone menu, the nav's scrolled state and waking slider photos.
 */

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

export function Design3Client() {
  const pathname = usePathname()

  useEffect(() => {
    const nav = document.getElementById('site-nav')
    const toggle = document.getElementById('nav-toggle')
    const menu = document.getElementById('nav-menu')
    if (!nav || !toggle || !menu) return

    const setOpen = (open: boolean) => {
      nav.classList.toggle('is-open', open)
      toggle.setAttribute('aria-expanded', String(open))
      document.body.classList.toggle('menu-open', open)
    }
    const onToggle = () => setOpen(!nav.classList.contains('is-open'))
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    const onLink = (e: Event) => { if ((e.target as Element).closest('a')) setOpen(false) }
    const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 12)
    // Photos after the first in a slider sit off to the side, where lazy
    // loading never sees them. Load a slider's photos once someone points at,
    // touches or focuses it.
    const wake = (e: Event) => {
      const sl = (e.target as Element | null)?.closest?.('.at-sl, .at-card')
      if (!sl || (sl as HTMLElement).dataset.awake) return
      ;(sl as HTMLElement).dataset.awake = '1'
      sl.querySelectorAll('img[loading="lazy"]').forEach(img => img.setAttribute('loading', 'eager'))
    }

    toggle.addEventListener('click', onToggle)
    menu.addEventListener('click', onLink)
    document.addEventListener('keydown', onKey)
    window.addEventListener('scroll', onScroll, { passive: true })
    document.addEventListener('pointerover', wake, { passive: true })
    document.addEventListener('touchstart', wake, { passive: true })
    document.addEventListener('focusin', wake)
    onScroll()

    return () => {
      setOpen(false)
      toggle.removeEventListener('click', onToggle)
      menu.removeEventListener('click', onLink)
      document.removeEventListener('keydown', onKey)
      window.removeEventListener('scroll', onScroll)
      document.removeEventListener('pointerover', wake)
      document.removeEventListener('touchstart', wake)
      document.removeEventListener('focusin', wake)
    }
  }, [pathname])

  return null
}
