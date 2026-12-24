'use client'

/**
 * Drives the homepage's scroll scenes. Every `[data-scene]` element gets
 * `--p`, 0 to 1:
 *   data-scene="pin"   progress through a tall section whose child is sticky
 *   data-scene="pass"  progress of the element crossing the screen
 *   data-scene="wheel" like pin, and marks the card at the top `.is-on`
 *
 * `html.has-scenes` switches the CSS from its plain layout to the animated one,
 * so without JavaScript or with reduced motion everything is simply laid out.
 * Films marked `data-film` play only while on screen.
 */

import { useEffect } from 'react'

const clamp = (n: number) => Math.min(Math.max(n, 0), 1)

export function ScrollScenes() {
  useEffect(() => {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)')
    const root = document.documentElement
    const scenes = [...document.querySelectorAll<HTMLElement>('[data-scene]')]
    const films = [...document.querySelectorAll<HTMLVideoElement>('video[data-film]')]
    let frame = 0

    const update = () => {
      frame = 0
      const vh = window.innerHeight
      // Read every position first, then write, to avoid layout thrash.
      const boxes = scenes.map(el => el.getBoundingClientRect())
      const pins = scenes.map(el => (el.firstElementChild as HTMLElement).offsetHeight)
      scenes.forEach((el, i) => {
        const { top, height } = boxes[i]
        if (top > vh * 1.5 || top + height < -vh * 0.5) return
        const pass = el.dataset.scene === 'pass'
        const p = pass ? clamp((vh - top) / (vh + height)) : clamp((vh - pins[i] - top) / Math.max(height - pins[i], 1))
        if (el.dataset.scene !== 'wheel') {
          el.style.setProperty('--p', p.toFixed(4))
        } else {
          const cards = el.querySelectorAll('.wh-card')
          // Ease each step so the wheel rests a moment on every card.
          const t = p * (cards.length - 1)
          const eased = (t - Math.sin(2 * Math.PI * t) / (2 * Math.PI)) / (cards.length - 1)
          el.style.setProperty('--p', eased.toFixed(4))
          const on = Math.round(t)
          cards.forEach((c, n) => c.classList.toggle('is-on', n === on))
        }
      })
    }
    const queue = () => { if (!frame) frame = requestAnimationFrame(update) }

    const io = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        const film = target as HTMLVideoElement
        if (isIntersecting && !still.matches) film.play().catch(() => {})
        else film.pause()
      }
    }, { rootMargin: '100px' })

    const setUp = () => {
      root.classList.toggle('has-scenes', !still.matches)
      films.forEach(f => { io.unobserve(f); io.observe(f) })
      update()
    }
    setUp()
    still.addEventListener('change', setUp)
    window.addEventListener('scroll', queue, { passive: true })
    window.addEventListener('resize', queue)
    return () => {
      cancelAnimationFrame(frame)
      io.disconnect()
      still.removeEventListener('change', setUp)
      window.removeEventListener('scroll', queue)
      window.removeEventListener('resize', queue)
      root.classList.remove('has-scenes')
    }
  }, [])

  return null
}
