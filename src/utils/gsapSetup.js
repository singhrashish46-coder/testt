/**
 * gsapSetup.js — single place where GSAP + ScrollTrigger get registered.
 *
 * Import `gsap` and `ScrollTrigger` from HERE (not directly from 'gsap')
 * in any component that needs them, so registration only happens once
 * and prefers-reduced-motion is respected consistently everywhere.
 *
 * Usage in a component:
 *   import { gsap, ScrollTrigger, prefersReducedMotion } from '@utils/gsapSetup'
 */

import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export const prefersReducedMotion = () =>
  matchMedia('(prefers-reduced-motion: reduce)').matches

// Sensible premium-feel default easing/duration, reused across phases
// so every GSAP animation in the site feels consistent.
export const EASE = 'power3.out'
export const DURATION = 0.8

export { gsap, ScrollTrigger }
