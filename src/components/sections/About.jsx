import { about } from '../../data/portfolio'
import EngineeringIdCard from '../ui/EngineeringIdCard'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'

const lifecycle = ['Requirements', 'Architecture', 'Design', 'Implementation', 'Integration', 'Validation', 'Release']

export default function About() {
  return (
    <section id="about" className="section border-t border-ink-100">
      <div className="container-page">
        <SectionHeading index="01" eyebrow="About" title="Software that lives close to the hardware." />

        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <div className="space-y-5 text-[17px] leading-relaxed text-ink-600">
            {about.paragraphs.map((p, i) => (
              <Reveal key={i} delay={i * 0.06}>
                <p>{p}</p>
              </Reveal>
            ))}
            <Reveal delay={0.2} className="pt-4">
              <EngineeringIdCard />
            </Reveal>
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              {about.highlights.map((h, i) => (
                <Reveal key={h.label} delay={i * 0.06} className={`card ${['', 'card-blue', 'card-grey'][i % 3]} p-5`}>
                  <p className="text-2xl font-semibold tracking-tight text-ink-900 sm:text-3xl">{h.value}</p>
                  <p className="mt-1.5 text-sm leading-snug text-ink-500">{h.label}</p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.2} className="card card-blue p-5">
              <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-500">Lifecycle coverage</p>
              <ol className="relative space-y-2.5 border-l border-accent-200 pl-5">
                {lifecycle.map((step) => (
                  <li key={step} className="relative text-sm text-ink-700">
                    <span className="absolute -left-[24.5px] top-1/2 h-2 w-2 -translate-y-1/2 rounded-full border-2 border-white bg-accent-400" aria-hidden="true" />
                    {step}
                  </li>
                ))}
              </ol>
              <p className="mt-4 text-xs text-ink-500">Delivered in V-Model and Agile programs.</p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
