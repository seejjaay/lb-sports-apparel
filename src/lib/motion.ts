/** Shared easing: long, soft deceleration. Used by every reveal so the site moves as one. */
export const EASE = [0.22, 1, 0.36, 1] as const

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches
