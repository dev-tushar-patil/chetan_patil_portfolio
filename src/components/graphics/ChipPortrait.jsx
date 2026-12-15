import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import CpelChip from './CpelChip'

// Pin positions along one 400-unit side; the chip body spans 56..344.
const PINS = [86, 124, 162, 200, 238, 276, 314]

// Which pins on each side get an outgoing trace, and which way it bends.
const SIDE_TRACES = [
  [
    [124, -14],
    [200, 14],
    [276, 14],
  ],
  [
    [86, 14],
    [162, -14],
    [238, 14],
    [314, -14],
  ],
  [
    [124, 14],
    [238, -14],
  ],
  [
    [162, 14],
    [200, -14],
    [276, 14],
  ],
]

function Side({ rotate, traces, offset, sparks }) {
  return (
    <g transform={`rotate(${rotate} 200 200)`}>
      {PINS.map((x) => (
        <rect key={x} x={x - 3} y={44} width={6} height={12} rx={1.5} className="fill-ink-300" />
      ))}
      {traces.map(([x, d], i) => {
        const path = `M${x} 44 V30 L${x + d} 16 V0`
        return (
          <g key={x}>
            <path d={path} className="stroke-accent-200" strokeWidth={1.5} fill="none" />
            <path
              d={path}
              pathLength="1"
              className="trace-pulse stroke-accent-500"
              strokeWidth={2}
              strokeLinecap="round"
              fill="none"
              style={{ animationDelay: `${(offset + i) * 0.7}s` }}
            />
            <circle cx={x + d} cy={16} r={2.5} className="fill-white stroke-accent-300" strokeWidth={1.5} />
            {sparks && (
              <circle r={5} fill="url(#chip-spark)" opacity="0">
                <animateMotion dur="4.5s" begin={`${-((offset * 1.3 + i) % 4.5)}s`} repeatCount="indefinite" path={path} />
                <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.15;0.8;1" dur="4.5s" begin={`${-((offset * 1.3 + i) % 4.5)}s`} repeatCount="indefinite" />
              </circle>
            )}
          </g>
        )
      })}
    </g>
  )
}

// Profile photo framed as a microchip, with signals pulsing out along its traces.
export default function ChipPortrait({ src, alt }) {
  const [failed, setFailed] = useState(false)
  const reduce = useReducedMotion()

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
      className="relative aspect-square w-[min(78vw,380px)]"
    >
      <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <radialGradient id="chip-spark">
            <stop offset="0%" stopColor="#F0FBFF" />
            <stop offset="35%" stopColor="#7DD3FC" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#78B1EE" stopOpacity="0" />
          </radialGradient>
        </defs>
        {SIDE_TRACES.map((traces, i) => (
          <Side key={i} rotate={i * 90} traces={traces} offset={i} sparks={!reduce} />
        ))}
      </svg>

      {/* Soft blue edge glow that slowly breathes */}
      <span className="chip-breathe absolute inset-[14%] rounded-[1.75rem] shadow-chip-glow" aria-hidden="true" />

      {/* Chip body */}
      <div className="absolute inset-[14%] rounded-[1.75rem] border border-accent-200 bg-white p-2.5 shadow-chip-glow">
        <div className="relative h-full w-full overflow-hidden rounded-[1.3rem] bg-ink-50">
          {!failed ? (
            <img
              src={src}
              alt={alt}
              width="400"
              height="400"
              fetchpriority="high"
              onError={() => setFailed(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="dot-grid relative flex h-full w-full flex-col items-center justify-center bg-card-ice" role="img" aria-label="CPEL">
              {/* Die outline with corner bond pads */}
              <span className="absolute inset-[10%] rounded-xl border border-accent-200/80" aria-hidden="true">
                {['-left-1 -top-1', '-right-1 -top-1', '-left-1 -bottom-1', '-right-1 -bottom-1'].map((pos) => (
                  <span key={pos} className={`absolute ${pos} h-2 w-2 rounded-[2px] border border-accent-300 bg-white`} />
                ))}
              </span>
              <span className="relative pl-[0.14em] text-[clamp(2.4rem,9vw,3.6rem)] font-semibold leading-none tracking-[0.14em] text-ink-900">
                CPEL
              </span>
              {/* Small trace under the marking */}
              <svg viewBox="0 0 160 12" className="relative mt-4 w-[58%]" aria-hidden="true">
                <path d="M6 6 H60 L66 2 H94 L100 6 H154" fill="none" className="stroke-accent-300" strokeWidth={1.2} />
                <path d="M6 6 H60 L66 2 H94 L100 6 H154" pathLength="1" fill="none" className="trace-pulse stroke-accent-500" strokeWidth={1.6} strokeLinecap="round" style={{ animationDuration: '4s' }} />
                <circle cx={6} cy={6} r={3} className="fill-white stroke-accent-400" strokeWidth={1.2} />
                <circle cx={154} cy={6} r={3} className="fill-white stroke-accent-400" strokeWidth={1.2} />
              </svg>
            </div>
          )}
        </div>
        {/* Pin-1 marker, as on a real IC package */}
        <span className="absolute left-4 top-4 h-2 w-2 rounded-full bg-accent-400 ring-4 ring-white" aria-hidden="true" />
      </div>

      {/* Small floating CPEL chip, shown when the photo fills the main chip */}
      {!failed && (
        <motion.div
          className="absolute -left-3 bottom-[4%] w-[92px]"
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <CpelChip />
        </motion.div>
      )}
    </motion.div>
  )
}
