import { motion, useReducedMotion } from 'framer-motion'
import { ease } from '../lib/motion'

const H = 360
const HUB = 116
const R = 40

type Society = { name: string; x: number; y: number; logo?: number }

const W = 560
const cx = W / 2
const cy = H / 2

const societies: Society[] = [
  { name: 'PRS', x: 72, y: 72, logo: 32 },
  { name: 'GEMA', x: 72, y: 180, logo: 31 },
  { name: 'SACEM', x: 72, y: 288, logo: 42 },
  { name: 'ASCAP', x: 488, y: 72, logo: 46 },
  { name: 'JASRAC', x: 488, y: 180, logo: 46 },
  { name: '200+', x: 488, y: 288 },
]

function getLine(s: Society) {
  const dx = cx - s.x
  const dy = cy - s.y
  const dist = Math.hypot(dx, dy)
  const ux = dx / dist
  const uy = dy / dist
  const toHub = (HUB / 2 + 10) / Math.max(Math.abs(ux), Math.abs(uy))

  const x1 = s.x + ux * (R + 6)
  const y1 = s.y + uy * (R + 6)
  const x2 = cx - ux * toHub
  const y2 = cy - uy * toHub
  return { x1, y1, x2, y2, length: Math.hypot(x2 - x1, y2 - y1) }
}

export function SocietyNetwork() {
  const reduceMotion = useReducedMotion()

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="mx-auto block h-auto w-full max-w-[560px]"
      role="img"
      aria-label="Monetunes connected to PRS, GEMA, SACEM, ASCAP, JASRAC and 200+ other societies"
    >
      {societies.map((s, i) => {
        const { length, ...line } = getLine(s)
        return (
          <g key={s.name}>
            <motion.line
              {...line}
              stroke="#333"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.8, delay: 0.6 + i * 0.08, ease }}
            />
            {!reduceMotion && (
              <motion.line
                {...line}
                stroke="#d51a36"
                strokeWidth={2}
                strokeLinecap="round"
                strokeDasharray={`16 ${length}`}
                initial={{ strokeDashoffset: 16 }}
                animate={{ strokeDashoffset: -length }}
                transition={{
                  duration: 1.6,
                  delay: 1.5 + i * 0.5,
                  repeat: Infinity,
                  repeatDelay: 2,
                  ease: 'easeInOut',
                }}
              />
            )}
          </g>
        )
      })}

      {societies.map((s, i) => (
        <motion.g
          key={s.name}
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.4 + i * 0.07, ease }}
          style={{ transformOrigin: `${s.x}px ${s.y}px` }}
          className="group"
        >
          <circle
            cx={s.x}
            cy={s.y}
            r={R}
            fill="#121212"
            stroke="#2e2e2e"
            className="transition-colors duration-300 group-hover:stroke-brand"
          />
          {s.logo ? (
            <image
              href={`/societies/${s.name.toLowerCase()}.png`}
              x={s.x - s.logo / 2}
              y={s.y - s.logo / 2}
              width={s.logo}
              height={s.logo}
            />
          ) : (
            <text
              x={s.x}
              y={s.y}
              dy="0.35em"
              textAnchor="middle"
              fontWeight={700}
              fontSize={19}
              fill="#e23a52"
            >
              {s.name}
            </text>
          )}
        </motion.g>
      ))}

      <motion.g
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.25, ease }}
        style={{ transformOrigin: `${cx}px ${cy}px` }}
      >
        <rect x={cx - HUB / 2} y={cy - HUB / 2} width={HUB} height={HUB} rx={12} fill="#d51a36" />
        <image
          href="/favicon-512.png"
          x={cx - 30}
          y={cy - 30}
          width={60}
          height={60}
          style={{ filter: 'brightness(0) invert(1)' }}
        />
      </motion.g>
    </svg>
  )
}
