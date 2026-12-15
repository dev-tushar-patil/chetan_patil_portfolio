// Compact CPEL microchip mark: package, pins, die and a soft pulsing ring.
// Size it with a width class, e.g. className="w-24".
const PINS = [32, 41, 50, 59, 68]

export default function CpelChip({ className = '' }) {
  return (
    <div className={`relative aspect-square ${className}`} role="img" aria-label="CPEL microchip">
      <span className="chip-pulse absolute inset-[18%] rounded-[14%] border border-accent-300" aria-hidden="true" />
      <svg viewBox="0 0 100 100" className="relative h-full w-full drop-shadow-[0_0_10px_rgba(74,144,222,0.22)]" aria-hidden="true">
        {PINS.map((p) => (
          <g key={p} className="fill-ink-300">
            <rect x={p - 1.6} y={10} width={3.2} height={8} rx={1} />
            <rect x={p - 1.6} y={82} width={3.2} height={8} rx={1} />
            <rect x={10} y={p - 1.6} width={8} height={3.2} rx={1} />
            <rect x={82} y={p - 1.6} width={8} height={3.2} rx={1} />
          </g>
        ))}
        <rect x={18} y={18} width={64} height={64} rx={10} className="fill-white stroke-accent-300" strokeWidth={1.4} />
        <rect x={25} y={25} width={50} height={50} rx={5} className="fill-accent-50 stroke-accent-200" strokeWidth={0.8} />
        <circle cx={24} cy={24} r={1.8} className="fill-accent-400" />
        <text
          x={50}
          y={55}
          textAnchor="middle"
          className="fill-ink-900"
          style={{ font: '600 14px Inter, system-ui, sans-serif', letterSpacing: '1px' }}
        >
          CPEL
        </text>
        <path d="M33 63 H44 L46 61 H54 L56 63 H67" fill="none" className="stroke-accent-300" strokeWidth={0.9} />
      </svg>
    </div>
  )
}
