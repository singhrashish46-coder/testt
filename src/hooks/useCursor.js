/**
 * useCursor — Zero-lag, GPU-accelerated Mr. Oops cursor
 *
 * KEY CHANGE: Removed the RAF lerp loop entirely.
 * Setting transform directly inside mousemove (before the next paint)
 * is TRUE 1:1 tracking — no frame lag, no interpolation, no stutter.
 *
 * translate3d() promotes the element to its own compositor layer so the
 * GPU can move it independently from the CPU render pipeline.
 *
 * The grow/shrink effect uses a CSS `scale` property with its own
 * transition — completely decoupled from the position transform.
 */

import { useEffect, useRef, useState } from 'react'

const useCursor = () => {
  const cursorRef  = useRef(null)
  const [isGrowing, setIsGrowing] = useState(false)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const isFinePointer = matchMedia('(pointer:fine)').matches
    const okMotion      = !matchMedia('(prefers-reduced-motion:reduce)').matches
    if (!isFinePointer || !okMotion) return

    document.body.classList.add('has-cursor')
    setIsVisible(true)

    let started = false
    const el = cursorRef.current

    // Direct mousemove → transform: zero frame lag
    const onMove = e => {
      if (!el) return
      // translate3d = GPU compositing, no layout/paint triggered
      el.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`

      if (!started) {
        started = true
        el.style.opacity = '1'
      }
    }

    const onOver = e => {
      setIsGrowing(Boolean(
        e.target.closest('a, button, [role="button"], .work-card, .filter-btn')
      ))
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('mouseover', onOver, { passive: true })

    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseover', onOver)
      document.body.classList.remove('has-cursor')
    }
  }, [])

  return { cursorRef, isGrowing, isVisible }
}

export default useCursor
