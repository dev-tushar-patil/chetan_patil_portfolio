import { GraduationCap } from 'lucide-react'
import { education } from '../../data/portfolio'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'

export default function Education() {
  return (
    <section id="education" className="section border-t border-ink-100">
      <div className="container-page">
        <SectionHeading index="04" eyebrow="Education" title="Foundations in electronics and embedded design." />
        <div className="grid gap-5 md:grid-cols-2">
          {education.map((e, i) => (
            <Reveal key={e.institution} delay={i * 0.08} className={`card ${i % 2 ? 'card-blue' : ''} flex gap-5 p-6 sm:p-7`}>
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent-100 bg-accent-50 text-accent-600">
                <GraduationCap size={20} strokeWidth={1.8} aria-hidden="true" />
              </div>
              <div>
                <p className="font-mono text-xs text-ink-500">{e.period}</p>
                <h3 className="mt-1.5 text-lg font-semibold tracking-tight text-ink-900">{e.degree}</h3>
                <p className="mt-0.5 text-[15px] text-ink-600">{e.field}</p>
                <p className="mt-3 text-sm font-medium text-ink-500">{e.institution}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
