import { identity } from '../../data/portfolio'
import CpelChip from '../graphics/CpelChip'

// Pads sit on the corners of the inner outline (inset 10px), centred on the line.
const corners = ['left-[7px] top-[7px]', 'right-[7px] top-[7px]', 'left-[7px] bottom-[7px]', 'right-[7px] bottom-[7px]']

// A compact "technical ID card" with a PCB-style inner outline, pads and a running spark.
export default function EngineeringIdCard() {
  return (
    <article className="card card-blue card-still relative overflow-hidden p-6 shadow-chip-glow sm:p-7">
      {/* PCB outline, corner pads and a spark running along the top edge */}
      <span className="pointer-events-none absolute inset-2.5 rounded-xl border border-dashed border-accent-200" aria-hidden="true" />
      {corners.map((c) => (
        <span key={c} className={`pointer-events-none absolute ${c} h-2 w-2 rounded-[2px] border border-accent-300 bg-white`} aria-hidden="true" />
      ))}
      <span className="pointer-events-none absolute inset-x-2.5 top-2.5 h-px" aria-hidden="true">
        <span className="edge-spark absolute top-0 h-px w-12 bg-gradient-to-r from-transparent via-cyan-300 to-transparent" />
      </span>

      <div className="relative flex items-start justify-between gap-4">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent-600">Engineering_ID</p>
          <h3 className="mt-2 text-xl font-semibold tracking-tight text-ink-900 sm:text-2xl">{identity.title}</h3>
        </div>
        <CpelChip className="w-14 shrink-0 sm:w-16" />
      </div>

      <dl className="relative mt-6 space-y-3">
        {identity.rows.map((r) => (
          <div key={r.key} className="flex items-center gap-3">
            <dt className="w-16 shrink-0 font-mono text-[10px] tracking-[0.14em] text-ink-500">{r.key}</dt>
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent-400 shadow-[0_0_6px_rgba(125,211,252,0.9)]" aria-hidden="true" />
            <dd className="text-[15px] font-medium text-ink-800">{r.text}</dd>
          </div>
        ))}
      </dl>

      <ul className="relative mt-6 flex flex-wrap gap-2 border-t border-accent-100 pt-5" aria-label="Focus tags">
        {identity.tags.map((t) => (
          <li key={t} className="rounded-md border border-accent-100 bg-white px-2 py-1 font-mono text-[10px] tracking-[0.1em] text-ink-600">
            {t}
          </li>
        ))}
      </ul>
    </article>
  )
}
