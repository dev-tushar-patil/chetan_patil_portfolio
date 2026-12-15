import { CircuitBoard, Cpu, Layers, TerminalSquare } from 'lucide-react'
import { highlights } from '../../data/portfolio'
import Reveal from '../ui/Reveal'

const icons = { years: Cpu, domain: CircuitBoard, linux: TerminalSquare, products: Layers }

// Compact professional statistics shown directly under the hero introduction.
export default function Highlights() {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4" aria-label="Professional highlights">
      {highlights.map((h, i) => {
        const Icon = icons[h.key] ?? Cpu
        return (
          <Reveal
            as="li"
            key={h.key}
            delay={0.35 + i * 0.07}
            className={`card relative flex flex-col overflow-hidden p-4 sm:p-5 ${h.value ? 'card-blue' : ''}`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-accent-100 bg-white text-accent-600 sm:h-9 sm:w-9">
                <Icon size={16} strokeWidth={1.8} aria-hidden="true" />
              </span>
              <span className="truncate font-mono text-[9.5px] tracking-[0.12em] text-ink-400 sm:text-[10px]" aria-hidden="true">
                {h.tag}
              </span>
            </div>

            {h.value ? (
              <p className="mt-4 text-[2.6rem] font-semibold leading-none tracking-tight text-ink-900 sm:text-5xl">
                {h.value.replace('+', '')}
                <span className="text-accent-500">+</span>
              </p>
            ) : (
              <p className="mt-4 text-[15px] font-semibold leading-snug text-ink-900 sm:text-lg">{h.title}</p>
            )}
            <p className="mt-1.5 text-xs text-ink-500 sm:text-sm">{h.caption}</p>

            {/* Tiny trace and node in the corner */}
            <span className="pointer-events-none absolute bottom-3 right-3 flex items-center" aria-hidden="true">
              <span className="h-px w-5 bg-accent-200" />
              <span className="h-1.5 w-1.5 rounded-full border border-accent-300 bg-white" />
            </span>
          </Reveal>
        )
      })}
    </ul>
  )
}
