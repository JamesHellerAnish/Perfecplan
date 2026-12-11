'use client'

/**
 * Client-side behaviours ported from design3/script.js.
 *
 * Skipped deliberately (not present in the ported markup):
 *   - #estimator (display:none in the source) and its image-analysis engine
 *   - #reviews carousel (commented out in the source)
 *   - .gt gallery filter and the #fhTrack farmhouse carousel (superseded by venue tabs)
 *
 * The contact form is handled by ContactForm.tsx with React state instead of
 * the DOM manipulation the original script used.
 *
 * Motion: layout.tsx adds `html.js` before paint so `.reveal` / `[data-anim]`
 * content can start hidden. Setting `window.__pfMotion` tells that inline
 * script this component took over; if it never runs, the script removes
 * `html.js` after load so nothing stays invisible.
 */

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

declare global {
  interface Window {
    __pfMotion?: boolean
  }
}

export function Design3Client() {
  const pathname = usePathname()

  useEffect(() => {
    const cleanups: Array<() => void> = []

    const on = <K extends keyof WindowEventMap>(
      target: Window | Document | Element,
      type: K | string,
      handler: EventListenerOrEventListenerObject,
      opts?: AddEventListenerOptions,
    ) => {
      target.addEventListener(type, handler, opts)
      cleanups.push(() => target.removeEventListener(type, handler, opts))
    }

    // --- Preloader ---
    const preloader = document.getElementById('preloader')
    if (preloader && !preloader.classList.contains('loaded')) {
      const timer = window.setTimeout(() => preloader.classList.add('loaded'), 1200)
      cleanups.push(() => window.clearTimeout(timer))
    }

    // --- Navbar scroll state, back-to-top, scroll progress, scroll-spy ---
    const navbar = document.getElementById('navbar')
    const btt = document.getElementById('btt')
    const progress = document.getElementById('scroll-progress')
    const spy = [...document.querySelectorAll<HTMLElement>('section[id]')]
      .map(sec => ({ sec, link: document.querySelector(`.menu-link[href="#${sec.id}"]`) }))
      .filter(s => s.link)

    let ticking = false
    const update = () => {
      ticking = false
      const sy = window.scrollY
      navbar?.classList.toggle('scrolled', sy > 60)
      btt?.classList.toggle('visible', sy > 500)
      if (progress) {
        const max = document.documentElement.scrollHeight - window.innerHeight
        progress.style.transform = `scaleX(${max > 0 ? Math.min(sy / max, 1) : 0})`
      }
      spy.forEach(({ sec, link }) => {
        const top = sec.offsetTop - 120
        link!.classList.toggle('active', sy >= top && sy < top + sec.offsetHeight)
      })
    }
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(update)
    }
    on(window, 'scroll', onScroll, { passive: true })
    on(window, 'resize', onScroll, { passive: true })
    update() // set correct state after a client-side navigation

    if (btt) {
      on(btt, 'click', () => window.scrollTo({ top: 0, behavior: 'smooth' }))
    }

    // --- Mobile nav ---
    const burger = document.getElementById('burger')
    const menu = document.getElementById('menu')
    if (burger && menu) {
      const setOpen = (open: boolean) => {
        burger.classList.toggle('active', open)
        menu.classList.toggle('active', open)
        burger.setAttribute('aria-expanded', String(open))
        document.body.classList.toggle('menu-open', open)
      }
      on(burger, 'click', () => setOpen(!menu.classList.contains('active')))
      menu.querySelectorAll('.menu-link').forEach(l => on(l, 'click', () => setOpen(false)))
      on(document, 'keydown', e => {
        if ((e as KeyboardEvent).key === 'Escape') setOpen(false)
      })
      on(document, 'click', e => {
        const t = e.target as Node
        if (menu.classList.contains('active') && !menu.contains(t) && !burger.contains(t)) setOpen(false)
      })
      cleanups.push(() => setOpen(false))
    }

    // --- Scroll reveal, staggered groups and count-up numbers ---
    window.__pfMotion = true
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const animated = [...new Set(document.querySelectorAll<Element>('.reveal, [data-anim]'))]

    document.querySelectorAll<HTMLElement>('[data-anim="stagger"]').forEach(group => {
      Array.from(group.children).forEach((child, i) => {
        ;(child as HTMLElement).style.setProperty('--i', String(Math.min(i, 8)))
      })
    })

    const countUp = (el: HTMLElement) => {
      if (el.dataset.counted) return
      el.dataset.counted = '1'
      const raw = el.dataset.count ?? ''
      const target = Number(raw)
      if (!Number.isFinite(target) || reducedMotion) return
      const decimals = (raw.split('.')[1] || '').length
      const start = performance.now()
      const step = (now: number) => {
        const p = Math.min((now - start) / 1400, 1)
        el.textContent = (target * (1 - Math.pow(1 - p, 3))).toFixed(decimals)
        if (p < 1) requestAnimationFrame(step)
      }
      requestAnimationFrame(step)
    }

    const show = (el: Element) => {
      el.classList.add('visible', 'in')
      if (el instanceof HTMLElement && el.dataset.count !== undefined) countUp(el)
      el.querySelectorAll<HTMLElement>('[data-count]').forEach(countUp)
    }

    if (reducedMotion) {
      animated.forEach(show)
    } else {
      const obs = new IntersectionObserver(
        entries => {
          entries.forEach(e => {
            if (e.isIntersecting) {
              show(e.target)
              obs.unobserve(e.target)
            }
          })
        },
        { threshold: 0.08, rootMargin: '0px 0px -40px 0px' },
      )
      animated.forEach(el => obs.observe(el))
      document.querySelectorAll('[data-count]').forEach(el => {
        if (!el.closest('.reveal, [data-anim]')) obs.observe(el)
      })
      cleanups.push(() => obs.disconnect())
    }

    // --- FAQ accordion (home page — .faq-q/.faq-a).
    //     SEO pages use native <details>, which needs no JS. ---
    document.querySelectorAll<HTMLButtonElement>('.faq-q').forEach(btn => {
      on(btn, 'click', () => {
        const item = btn.parentElement
        const wasActive = item?.classList.contains('active')
        document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'))
        if (!wasActive) item?.classList.add('active')
      })
    })

    // --- Venue tabs ---
    const venueTabs = document.querySelectorAll<HTMLElement>('.venue-tab-btn')
    const venuePanels = document.querySelectorAll('.venue-panel')
    venueTabs.forEach(tab => {
      on(tab, 'click', () => {
        const target = tab.dataset.venue
        venueTabs.forEach(t => t.classList.remove('active'))
        tab.classList.add('active')
        venuePanels.forEach(panel => {
          const active = panel.id === `venue-${target}`
          panel.classList.toggle('active', active)
          // content in a hidden panel never intersected, so reveal it now
          if (active) panel.querySelectorAll('.reveal, [data-anim]').forEach(show)
        })
      })
    })

    // --- Smooth scroll for same-page anchors ---
    document.querySelectorAll('a[href^="#"]').forEach(link => {
      on(link, 'click', e => {
        const href = link.getAttribute('href')
        if (!href || href === '#') return
        const target = document.querySelector(href)
        if (target) {
          e.preventDefault()
          target.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
      })
    })

    return () => cleanups.forEach(fn => fn())
  }, [pathname])

  // --- Floating petals (mounted once, independent of route) ---
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const glyphs = ['🌸', '✿', '❀', '🌺', '💮', '🍃', '🌿', '🌼', '✦']
    const live = new Set<HTMLElement>()

    const style = document.createElement('style')
    style.textContent = `
      @keyframes petalFall {
        0%   { transform: translateY(0) rotate(0deg) translateX(0); }
        25%  { transform: translateY(25vh) rotate(90deg) translateX(30px); }
        50%  { transform: translateY(50vh) rotate(180deg) translateX(-20px); }
        75%  { transform: translateY(75vh) rotate(270deg) translateX(40px); }
        100% { transform: translateY(110vh) rotate(360deg) translateX(-10px); opacity: 0; }
      }
      @keyframes fadeUp {
        from { opacity: 0; transform: translateY(20px); }
        to   { opacity: 1; transform: translateY(0); }
      }
    `
    document.head.appendChild(style)

    const createPetal = () => {
      const petal = document.createElement('div')
      petal.textContent = glyphs[Math.floor(Math.random() * glyphs.length)]
      petal.style.cssText = `
        position: fixed; top: -40px; font-size: ${Math.random() * 20 + 14}px;
        left: ${Math.random() * 100}vw; pointer-events: none; z-index: 1;
        opacity: ${Math.random() * 0.15 + 0.05};
        animation: petalFall ${Math.random() * 8 + 8}s linear forwards;
      `
      document.body.appendChild(petal)
      live.add(petal)
      window.setTimeout(() => {
        petal.remove()
        live.delete(petal)
      }, 16000)
    }

    // fewer petals on phones
    const interval = window.setInterval(createPetal, window.innerWidth < 768 ? 6000 : 3000)
    const burst = [0, 1, 2].map(i => window.setTimeout(createPetal, i * 500))

    return () => {
      window.clearInterval(interval)
      burst.forEach(window.clearTimeout)
      live.forEach(p => p.remove())
      style.remove()
    }
  }, [])

  return null
}
