import { motion } from 'framer-motion'

const societies = [
  'AACIMH', 'ABRAMUS', 'ACAM', 'ACDAM', 'ACUM', 'ADDAF',
  'AEI-GUATEMALA', 'AGADU', 'AKKA-LAA', 'AKM', 'ALBAUTOR', 'AMAR',
]

export function SocietyMarquee() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8, delay: 1.1 }}
      className="border-t border-line pt-8"
    >
      <p className="text-xs font-medium uppercase tracking-[0.2em] text-fg-secondary">
        We reconcile across 200+ societies
      </p>

      <div className="marquee mt-6 overflow-hidden">
        <ul className="animate-marquee flex w-max">
          {[...societies, ...societies].map((name, i) => (
            <li
              key={i}
              aria-hidden={i >= societies.length}
              className="flex h-14 w-[148px] items-center justify-center md:h-20 md:w-[178px]"
            >
              <img
                src={`/societies/${name.toLowerCase()}.png`}
                alt={`${name} logo`}
                className="max-h-full max-w-full object-contain opacity-60 brightness-0 invert transition-opacity hover:opacity-100"
              />
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  )
}
