'use client'

/**
 * Site-wide client behaviour for the Atelier design.
 *
 * Motion lives in the hover slides (CSS) and the homepage scenes
 * (ScrollScenes.tsx), so the old preloader,
 * floating petals, scroll reveal and count-ups are gone. Kept from the original:
 * the phone menu, scroll progress, back-to-top and the nav's scrolled state;
 * new: waking slider photos.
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
    const btt = document.getElementById('btt')
    const progress = document.getElementById('scroll-progress')
    let ticking = false
    const update = () => {
      ticking = false
      const sy = window.scrollY
      nav.classList.toggle('is-scrolled', sy > 12)
      btt?.classList.toggle('visible', sy > 500)
      if (progress) {
        const max = document.documentElement.scrollHeight - window.innerHeight
        progress.style.transform = `scaleX(${max > 0 ? Math.min(sy / max, 1) : 0})`
      }
    }
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update) } }
    const toTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })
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
    btt?.addEventListener('click', toTop)
    update()

    return () => {
      setOpen(false)
      toggle.removeEventListener('click', onToggle)
      menu.removeEventListener('click', onLink)
      document.removeEventListener('keydown', onKey)
      window.removeEventListener('scroll', onScroll)
      btt?.removeEventListener('click', toTop)
      document.removeEventListener('pointerover', wake)
      document.removeEventListener('touchstart', wake)
      document.removeEventListener('focusin', wake)
    }
  }, [pathname])

  return null
}
