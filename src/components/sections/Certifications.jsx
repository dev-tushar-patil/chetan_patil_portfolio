import { BadgeCheck } from 'lucide-react'
import { certifications } from '../../data/portfolio'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'

export default function Certifications() {
  return (
    <section id="certifications" className="section">
      <div className="container-page">
        <SectionHeading index="05" eyebrow="Certifications" title="Continued learning." />
        <ul className="grid gap-5 md:grid-cols-3">
          {certifications.map((c, i) => (
            <Reveal as="li" key={c.title} delay={i * 0.07} className={`card ${['', 'card-blue', 'card-grey'][i % 3]} flex flex-col p-6`}>
              <BadgeCheck size={22} strokeWidth={1.8} className="text-accent-500" aria-hidden="true" />
              <h3 className="mt-4 flex-1 text-[15px] font-semibold leading-snug text-ink-900">{c.title}</h3>
              <p className="mt-4 flex items-center justify-between border-t border-ink-200/70 pt-4 text-sm text-ink-500">
                <span>{c.issuer}</span>
                <span className="font-mono text-xs text-ink-500">{c.year}</span>
              </p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
