import { useId } from 'react'
import { useReducedMotion } from 'framer-motion'

// PCB-style backgrounds: thin traces, vias, tiny chips, and soft blue/cyan
// light particles drifting along the traces. Purely decorative.
//
// Coordinates are in a 1200x600 viewBox scaled with "slice". The hero set keeps
// its traces out of the area behind the headline (roughly x 220-600, y 180-440).
const VARIANTS = {
  hero: {
    traces: [
      { d: 'M0 120 H60 L95 85 H150', dur: 8 },
      { d: 'M0 520 H160 L200 480 H430 L460 510 H600', dur: 12 },
      { d: 'M0 300 H70 L100 270 H170', dur: 7 },
      { d: 'M700 0 V70 L740 110 V160', dur: 7 },
      { d: 'M1200 30 H1110 L1080 60 H1040', dur: 9 },
      { d: 'M935 330 H1000 L1040 290 H1200', dur: 8 },
      { d: 'M935 405 H990 L1030 445 H1200', dur: 9.5 },
      { d: 'M1200 560 H1070 L1030 520 H900', dur: 10 },
      { d: 'M820 600 V530 L860 490 V470', dur: 6.5 },
      { d: 'M560 600 V560 L600 520 H690', dur: 8 },
      { d: 'M640 170 H700 L730 200 V250', dur: 7.5 },
    ],
    chips: [
      [640, 170],
      [150, 85],
    ],
  },
  section: {
    traces: [
      { d: 'M0 120 H180 L220 80 H420', dur: 10 },
      { d: 'M0 210 H120 L160 250 H300 L330 220 H460', dur: 12 },
      { d: 'M0 480 H140 L190 430 H360', dur: 9 },
      { d: 'M1200 90 H1010 L970 130 H820', dur: 10 },
      { d: 'M1200 300 H1080 L1040 260 H900 L870 290 H760', dur: 13 },
      { d: 'M1200 520 H1050 L1010 480 H880', dur: 9 },
      { d: 'M560 600 V540 L600 500 V440', dur: 7 },
      { d: 'M700 0 V60 L660 100 V150', dur: 7 },
    ],
    chips: [
      [420, 80],
      [880, 480],
    ],
  },
}

// Finds the last point of a path made of M/H/V/L commands.
function endPoint(d) {
  let x = 0
  let y = 0
  const re = /([MHVL])\s*([\d.]+)(?:\s+([\d.]+))?/g
  let m
  while ((m = re.exec(d))) {
    const [, cmd, a, b] = m
    if (cmd === 'H') x = +a
    else if (cmd === 'V') y = +a
    else {
      x = +a
      y = +b
    }
  }
  return [x, y]
}

// A tiny processor package: body, pin-1 dot and short pins on each side.
export function MiniChip({ x, y, size = 26 }) {
  const h = size / 2
  const pins = [-h / 2, 0, h / 2]
  return (
    <g transform={`translate(${x} ${y})`}>
      {pins.map((p) => (
        <g key={p} className="stroke-accent-200" strokeWidth={1.2}>
          <line x1={p} y1={-h - 4} x2={p} y2={-h} />
          <line x1={p} y1={h} x2={p} y2={h + 4} />
          <line x1={-h - 4} y1={p} x2={-h} y2={p} />
          <line x1={h} y1={p} x2={h + 4} y2={p} />
        </g>
      ))}
      <rect x={-h} y={-h} width={size} height={size} rx={4} className="fill-white stroke-accent-300" strokeWidth={1.2} />
      <rect x={-h + 5} y={-h + 5} width={size - 10} height={size - 10} rx={2} className="fill-accent-50 stroke-accent-200" strokeWidth={0.8} />
      <circle cx={-h + 3.5} cy={-h + 3.5} r={1.2} className="fill-accent-400" />
    </g>
  )
}

// A plated via: ring with a hole, as used at trace ends.
function Via({ x, y }) {
  return (
    <g>
      <circle cx={x} cy={y} r={4} className="fill-white stroke-accent-200" strokeWidth={1.5} />
      <circle cx={x} cy={y} r={1.3} className="fill-accent-200" />
    </g>
  )
}

export default function CircuitBackground({ variant = 'section', particles = true, className = '' }) {
  const reduce = useReducedMotion()
  const uid = useId().replace(/:/g, '')
  const { traces, chips } = VARIANTS[variant]
  const chipKeys = new Set(chips.map(([x, y]) => `${x},${y}`))

  return (
    <svg
      viewBox="0 0 1200 600"
      preserveAspectRatio="xMidYMid slice"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient id={`spark-${uid}`}>
          <stop offset="0%" stopColor="#F0FBFF" />
          <stop offset="30%" stopColor="#7DD3FC" stopOpacity="0.95" />
          <stop offset="65%" stopColor="#78B1EE" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#78B1EE" stopOpacity="0" />
        </radialGradient>
      </defs>

      {traces.map(({ d, dur }, i) => {
        const [ex, ey] = endPoint(d)
        const begin = `${-((i * 1.7) % dur)}s`
        return (
          <g key={d}>
            <path d={d} fill="none" className="stroke-accent-100" strokeWidth={1.5} strokeLinejoin="round" />
            <path
              d={d}
              pathLength="1"
              fill="none"
              className="trace-pulse stroke-accent-300"
              strokeWidth={1.5}
              strokeLinecap="round"
              style={{ animationDelay: `${i * 0.9}s`, animationDuration: '6s' }}
            />
            {!chipKeys.has(`${ex},${ey}`) && <Via x={ex} y={ey} />}

            {particles && !reduce && (
              <circle r={7} fill={`url(#spark-${uid})`} opacity="0">
                <animateMotion dur={`${dur}s`} begin={begin} repeatCount="indefinite" path={d} />
                <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.12;0.85;1" dur={`${dur}s`} begin={begin} repeatCount="indefinite" />
              </circle>
            )}
          </g>
        )
      })}

      {/* Small screens show only a slice of the board, which sits behind text: no chips there */}
      <g className="max-lg:hidden">
        {chips.map(([x, y]) => (
          <MiniChip key={`${x},${y}`} x={x} y={y} />
        ))}
      </g>
    </svg>
  )
}
