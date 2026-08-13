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
 */

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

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
      const dismiss = () => preloader.classList.add('loaded')
      const timer = window.setTimeout(dismiss, 1200)
      cleanups.push(() => window.clearTimeout(timer))
    }

    // --- Navbar scroll state, back-to-top, scroll-spy ---
    const navbar = document.getElementById('navbar')
    const btt = document.getElementById('btt')

    const onScroll = () => {
      const sy = window.scrollY
      navbar?.classList.toggle('scrolled', sy > 60)
      btt?.classList.toggle('visible', sy > 500)

      document.querySelectorAll<HTMLElement>('section[id]').forEach(sec => {
        const top = sec.offsetTop - 120
        const link = document.querySelector(`.menu-link[href="#${sec.id}"]`)
        link?.classList.toggle('active', sy >= top && sy < top + sec.offsetHeight)
      })
    }
    on(window, 'scroll', onScroll, { passive: true })
    onScroll() // set correct state after a client-side navigation

    if (btt) {
      on(btt, 'click', () => window.scrollTo({ top: 0, behavior: 'smooth' }))
    }

    // --- Mobile nav ---
    const burger = document.getElementById('burger')
    const menu = document.getElementById('menu')
    if (burger && menu) {
      const closeMenu = () => {
        burger.classList.remove('active')
        menu.classList.remove('active')
      }
      on(burger, 'click', () => {
        burger.classList.toggle('active')
        menu.classList.toggle('active')
      })
      menu.querySelectorAll('.menu-link').forEach(l => on(l, 'click', closeMenu))
    }

    // --- Scroll reveal ---
    // `.reveal` is opacity:0 until `.visible` lands, so anything that stops the
    // observer firing leaves the page blank. Skip the animation entirely when
    // the user prefers reduced motion.
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) {
      document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'))
    }

    const revealObs = new IntersectionObserver(
      entries => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            e.target.classList.add('visible')
            revealObs.unobserve(e.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -50px 0px' },
    )
    if (!reducedMotion) {
      document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el))
    }
    cleanups.push(() => revealObs.disconnect())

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
        venuePanels.forEach(panel => panel.classList.toggle('active', panel.id === `venue-${target}`))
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

    const interval = window.setInterval(createPetal, 3000)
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
