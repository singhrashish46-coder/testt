/**
 * CursorAura — premium gradient "air cloud" that trails the cursor.
 *
 * Layered, additively-blended, blurred radial-gradient puffs that spawn
 * along the mouse path and dissolve over time — reads as soft smoke /
 * aurora light rather than a single glowing circle. Brightens and grows
 * when hovering interactive elements (buttons, cards, links, pills).
 *
 * - Canvas2D (not DOM nodes) so dozens of puffs stay cheap at 60fps.
 * - Skips entirely on touch devices and when prefers-reduced-motion is set
 *   — same guard pattern as useCursor.js, so behaviour stays consistent.
 * - Sits just BELOW the Mr. Oops cursor in z-index, so the mascot stays
 *   the visual focal point and the cloud reads as an aura around it.
 * - Brand colours only (amber / teal) — no off-brand hues.
 */

import { useEffect, useRef } from 'react'

const COLORS = [
  { r: 245, g: 194, b: 10 },  // amber  — brand
  { r: 31,  g: 209, b: 181 }, // teal   — brand
]

const HOVER_SELECTOR =
  'a, button, [role="button"], .work-card, .filter-btn, .ch-row, ' +
  '.pf-card, .lib-pill, .work-pill, .ch-brief-cta'

const CursorAura = () => {
  const canvasRef = useRef(null)

  useEffect(() => {
    const isFinePointer = matchMedia('(pointer:fine)').matches
    const okMotion = !matchMedia('(prefers-reduced-motion:reduce)').matches
    if (!isFinePointer || !okMotion) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = window.innerWidth * dpr
      canvas.height = window.innerHeight * dpr
      canvas.style.width = `${window.innerWidth}px`
      canvas.style.height = `${window.innerHeight}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    const mouse  = { x: window.innerWidth / 2, y: window.innerHeight / 2 }
    const smooth = { x: mouse.x, y: mouse.y }
    let isGrowing = false
    let puffs = []
    let rafId
    let frame = 0

    const onMove = (e) => { mouse.x = e.clientX; mouse.y = e.clientY }
    const onOver = (e) => { isGrowing = Boolean(e.target.closest(HOVER_SELECTOR)) }

    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('mouseover', onOver, { passive: true })

    const spawn = () => {
      const c = COLORS[Math.floor(Math.random() * COLORS.length)]
      const growMul = isGrowing ? 1.6 : 1
      puffs.push({
        x: smooth.x + (Math.random() - 0.5) * 14,
        y: smooth.y + (Math.random() - 0.5) * 14,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        r: (18 + Math.random() * 16) * growMul,
        maxR: (46 + Math.random() * 30) * growMul,
        alpha: isGrowing ? 0.30 : 0.18,
        color: c,
      })
    }

    const tick = () => {
      frame++
      // inertia toward the real mouse position — organic delayed follow,
      // not 1:1 tracking (that's what makes it feel like air, not a dot)
      smooth.x += (mouse.x - smooth.x) * 0.16
      smooth.y += (mouse.y - smooth.y) * 0.16

      const spawnEvery = isGrowing ? 1 : 2
      if (frame % spawnEvery === 0) spawn()

      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)
      ctx.globalCompositeOperation = 'lighter' // additive bloom
      ctx.filter = 'blur(14px)'

      puffs = puffs.filter((p) => p.alpha > 0.004)
      for (const p of puffs) {
        p.x += p.vx
        p.y += p.vy
        p.r += (p.maxR - p.r) * 0.06
        p.alpha *= 0.965 // natural dissolve

        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r)
        grad.addColorStop(0, `rgba(${p.color.r},${p.color.g},${p.color.b},${p.alpha})`)
        grad.addColorStop(1, `rgba(${p.color.r},${p.color.g},${p.color.b},0)`)
        ctx.fillStyle = grad
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fill()
      }

      ctx.filter = 'none'
      ctx.globalCompositeOperation = 'source-over'

      rafId = requestAnimationFrame(tick)
    }
    rafId = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseover', onOver)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 99998,
        pointerEvents: 'none',
        mixBlendMode: 'screen',
        willChange: 'transform',
      }}
    />
  )
}

export default CursorAura
