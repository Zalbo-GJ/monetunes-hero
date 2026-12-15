import type { Variants } from 'framer-motion'

export const ease = [0.22, 1, 0.36, 1] as const

export const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
}

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
}

export const slideUp: Variants = {
  hidden: { y: '105%' },
  show: { y: 0, transition: { duration: 0.8, ease } },
}
