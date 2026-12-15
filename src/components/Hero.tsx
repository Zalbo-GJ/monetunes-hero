import { motion } from 'framer-motion'
import { RoyaltySearch } from './RoyaltySearch'
import { SocietyNetwork } from './SocietyNetwork'
import { SocietyMarquee } from './SocietyMarquee'
import { container, fadeUp, slideUp } from '../lib/motion'

export function Hero() {
  return (
    <section className="mx-auto w-full max-w-7xl px-5 pb-12 pt-12 sm:px-8 sm:pt-16 lg:pb-16 lg:pt-24">
      <div className="grid items-center gap-10 md:grid-cols-2 xl:gap-16">
        <motion.div variants={container} initial="hidden" animate="show" className="max-w-xl">
          <h1 className="text-[44px] font-extrabold leading-[1.02] tracking-[-0.025em] sm:text-6xl md:text-5xl lg:text-6xl xl:text-7xl xl:leading-none">
            <span className="block overflow-hidden pb-1">
              <motion.span variants={slideUp} className="block">
                Find royalties
              </motion.span>
            </span>{' '}
            <span className="block overflow-hidden pb-2">
              <motion.span variants={slideUp} className="block">
                you’re <span className="text-brand">owed</span>.
              </motion.span>
            </span>
          </h1>

          <motion.p variants={fadeUp} className="mt-6 text-[17px] leading-relaxed text-fg-secondary sm:text-lg">
            Monetunes scans 200+ collection societies to find black box royalties that belong to you. Keep 100%
            ownership.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-8 lg:mt-10">
            <RoyaltySearch />
          </motion.div>

          <motion.div variants={fadeUp} className="mt-6 flex flex-wrap items-center gap-3 text-sm text-fg-secondary">
            Label, publisher or manager?
            <a
              href="#"
              className="rounded border border-line px-3.5 py-2 font-medium text-fg transition-colors hover:border-fg/40"
            >
              Book a demo
            </a>
          </motion.div>
        </motion.div>

        <div className="hidden md:block">
          <SocietyNetwork />
        </div>
      </div>

      <div className="mt-14 lg:mt-20">
        <SocietyMarquee />
      </div>
    </section>
  )
}
