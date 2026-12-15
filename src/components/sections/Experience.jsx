import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { experience } from '../../data/portfolio'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'

// "Dec 2019 – Jan 2021" + "Jan 2024 – Present" -> "Dec 2019 – Present"
function overallPeriod(roles) {
  const start = roles[roles.length - 1].period.split('–')[0].trim()
  const end = roles[0].period.split('–')[1]?.trim()
  return end ? `${start} – ${end}` : start
}

function TimelineItem({ job, index }) {
  const period = overallPeriod(job.roles)
  const multi = job.roles.length > 1

  return (
    <li className="relative grid gap-4 pl-10 md:grid-cols-[11rem_1fr] md:gap-10 md:pl-0">
      {/* Node on the line */}
      <span
        className={`absolute left-[7px] top-7 h-[18px] w-[18px] -translate-x-1/2 rounded-full border-2 bg-white md:left-[calc(11rem+1.25rem)] ${
          job.assignment ? 'border-dashed border-ink-300' : 'border-accent-400'
        }`}
        aria-hidden="true"
      >
        {job.current && <span className="absolute inset-[3px] rounded-full bg-accent-400" />}
      </span>

      <div className="hidden pt-6 text-right font-mono text-xs leading-relaxed text-ink-500 md:block">{period}</div>

      <Reveal delay={0.04 * (index % 2)} className="md:pl-4">
        <article className={`card p-6 sm:p-7 ${job.assignment ? 'card-grey border-dashed shadow-none' : job.current ? 'card-blue' : ''}`}>
          <p className="mb-2 font-mono text-xs text-ink-500 md:hidden">{period}</p>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <h3 className="text-lg font-semibold tracking-tight text-ink-900">{job.company}</h3>
            {job.current && (
              <span className="rounded-full bg-accent-50 px-2.5 py-0.5 text-[11px] font-medium text-accent-700 ring-1 ring-accent-100">Current</span>
            )}
            {job.assignment && (
              <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-medium text-ink-500 ring-1 ring-ink-200">{job.note}</span>
            )}
          </div>

          {multi ? (
            <ol className="mt-5 space-y-3 border-l border-ink-200 pl-4">
              {job.roles.map((r, i) => (
                <li key={r.title} className="relative">
                  <span
                    className={`absolute -left-[21px] top-2 h-2 w-2 rounded-full ${i === 0 ? 'bg-accent-400' : 'bg-ink-300'}`}
                    aria-hidden="true"
                  />
                  <p className={`text-[15px] ${i === 0 ? 'font-medium text-ink-900' : 'text-ink-700'}`}>{r.title}</p>
                  <p className="font-mono text-xs text-ink-500">{r.period}</p>
                </li>
              ))}
            </ol>
          ) : (
            <p className="mt-1.5 text-[15px] font-medium text-ink-700">{job.roles[0].title}</p>
          )}

          {job.summary && <p className="mt-4 text-[15px] leading-relaxed text-ink-600">{job.summary}</p>}
          {job.project && (
            <p className="mt-4 text-[15px] leading-relaxed text-ink-600">
              <span className="mr-2 font-mono text-[11px] uppercase tracking-[0.14em] text-accent-600">Project</span>
              {job.project}
            </p>
          )}

          {job.tags?.length > 0 && (
            <ul className="mt-5 flex flex-wrap gap-2" aria-label="Topics">
              {job.tags.map((t) => (
                <li key={t} className="chip">
                  {t}
                </li>
              ))}
            </ul>
          )}
        </article>
      </Reveal>
    </li>
  )
}

export default function Experience() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] })
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  return (
    <section id="experience" className="section">
      <div className="container-page">
        <SectionHeading
          index="03"
          eyebrow="Experience"
          title="13+ years across automotive and semiconductor."
          description="From healthcare and industrial devices to infotainment, instrument clusters and automotive architecture."
        />

        <div ref={ref} className="relative">
          {/* Track and scroll-linked progress line */}
          <div className="absolute bottom-2 left-[7px] top-2 w-px bg-ink-200 md:left-[calc(11rem+1.25rem)]" aria-hidden="true" />
          <motion.div
            style={{ scaleY: progress }}
            className="absolute bottom-2 left-[7px] top-2 w-px origin-top bg-accent-400 md:left-[calc(11rem+1.25rem)]"
            aria-hidden="true"
          />
          <ol className="space-y-8">
            {experience.map((job, i) => (
              <TimelineItem key={job.company} job={job} index={i} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
