import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ease } from '../lib/motion'

const links = ['Pricing', 'Partners', 'How it works', 'Use Cases', 'Blog']
const calculator = 'Free Royalty Calculator'

export function Navbar() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <motion.header
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease }}
      className="relative z-30"
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8 xl:h-[72px]">
        <a href="#" aria-label="Monetunes home">
          <img src="/monetunes-logo.png" alt="Monetunes" className="h-7 w-auto" />
        </a>

        <nav aria-label="Main" className="hidden items-center gap-7 text-sm text-fg/80 xl:flex">
          {links.map((label) => (
            <a key={label} href="#" className="transition-colors hover:text-fg">
              {label}
            </a>
          ))}
          <a
            href="#"
            className="rounded border border-brand/60 px-3 py-1.5 text-brand transition-colors hover:border-brand hover:bg-brand/10"
          >
            {calculator}
          </a>
        </nav>

        <div className="hidden items-center gap-4 xl:flex">
          <a
            href="#"
            className="rounded bg-brand px-3.5 py-2 text-sm font-medium text-white transition-colors hover:bg-brand-hover"
          >
            Book a demo
          </a>
          <span className="h-6 w-px bg-line" aria-hidden="true" />
          <a href="#" className="text-sm text-fg/80 transition-colors hover:text-fg">
            Sign in
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="-mr-2 grid size-10 place-items-center xl:hidden"
        >
          <span className="relative block h-3.5 w-5">
            <motion.span
              className="absolute left-0 top-0 h-0.5 w-5 rounded bg-fg"
              animate={open ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
            />
            <motion.span
              className="absolute left-0 top-1.5 h-0.5 w-5 rounded bg-fg"
              animate={{ opacity: open ? 0 : 1 }}
            />
            <motion.span
              className="absolute left-0 top-3 h-0.5 w-5 rounded bg-fg"
              animate={open ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
            />
          </span>
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease }}
            className="absolute inset-x-0 top-full h-[calc(100dvh-4rem)] border-t border-line bg-ink px-5 pt-4 sm:px-8 xl:hidden"
          >
            <nav aria-label="Mobile" className="flex flex-col">
              {[...links, calculator].map((label) => (
                <a key={label} href="#" className="border-b border-line py-4 text-lg">
                  {label}
                </a>
              ))}
            </nav>
            <div className="mt-6 grid grid-cols-2 gap-3">
              <a href="#" className="rounded bg-brand py-3 text-center font-medium text-white">
                Book a demo
              </a>
              <a href="#" className="rounded border border-line py-3 text-center">
                Sign in
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
