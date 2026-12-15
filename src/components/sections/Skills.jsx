import { Boxes, Car, Code2, Cpu, Network, TerminalSquare } from 'lucide-react'
import { skills } from '../../data/portfolio'
import CircuitBackground from '../graphics/CircuitBackground'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'

const icons = {
  programming: Code2,
  embedded: Cpu,
  os: TerminalSquare,
  protocols: Network,
  automotive: Car,
  architecture: Boxes,
}

export default function Skills() {
  return (
    <section id="skills" className="section relative overflow-hidden border-t border-ink-100">
      <div className="absolute inset-0 opacity-90 [mask-image:linear-gradient(to_bottom,transparent,transparent_18%,black_45%,black_85%,transparent)]" aria-hidden="true">
        <CircuitBackground />
      </div>
      <div className="container-page relative">
        <SectionHeading
          index="02"
          eyebrow="Technical Skills"
          title="From bootloader to architecture."
          description="Core areas built up across firmware, platform and system-level work."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((group, i) => {
            const Icon = icons[group.key] ?? Cpu
            return (
              <Reveal key={group.key} delay={(i % 3) * 0.07} className={`card ${['', 'card-blue', 'card-grey'][i % 3]} group relative p-6`}>
                <span className="absolute right-5 top-5 font-mono text-[11px] text-ink-300 transition-colors group-hover:text-accent-500">
                  0x{String(i + 1).padStart(2, '0')}
                </span>
                <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-xl border border-accent-100 bg-accent-50 text-accent-600">
                  <Icon size={19} strokeWidth={1.8} aria-hidden="true" />
                </div>
                <h3 className="mb-4 text-base font-semibold text-ink-900">{group.title}</h3>
                <ul className="flex flex-wrap gap-2">
                  {group.items.map((s) => (
                    <li key={s} className="chip">
                      {s}
                    </li>
                  ))}
                </ul>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
