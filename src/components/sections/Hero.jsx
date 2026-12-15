import { motion } from 'framer-motion'
import { Download, MapPin, Send } from 'lucide-react'
import { profile } from '../../data/portfolio'
import Button from '../ui/Button'
import LinkedInConnect from '../ui/LinkedInConnect'
import ChipPortrait from '../graphics/ChipPortrait'
import CircuitBackground from '../graphics/CircuitBackground'
import CpelChip from '../graphics/CpelChip'
import Highlights from './Highlights'

const ease = [0.22, 1, 0.36, 1]
const item = (delay) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease },
})

const years = profile.experienceYears

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-16" aria-label="Introduction">
      {/* Background circuitry; masked so it fades out behind the headline on large screens */}
      <div className="absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)] lg:[mask-image:radial-gradient(ellipse_at_72%_50%,black_25%,transparent_70%)]" aria-hidden="true">
        <div className="dot-grid absolute inset-0 opacity-60" />
      </div>
      <div className="absolute inset-x-0 bottom-0 top-16 opacity-50 lg:opacity-100 [mask-image:linear-gradient(to_bottom,transparent,black_12%,black_70%,transparent)] lg:[mask-image:linear-gradient(to_bottom,transparent,black_10%,black_88%,transparent)]" aria-hidden="true">
        <CircuitBackground variant="hero" />
      </div>

      <div className="container-page relative grid items-center gap-10 pb-10 pt-8 sm:pt-12 lg:grid-cols-[1.15fr_1fr] lg:gap-10 lg:pb-14 lg:pt-16">
        <div>
          {/* Status, role label and (below lg) the compact chip */}
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <motion.div {...item(0)} className="flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-2 rounded-full border border-accent-200 bg-white/90 px-3 py-1.5 text-xs font-medium text-ink-700 backdrop-blur">
                  <span className="relative flex h-2 w-2" aria-hidden="true">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-400 opacity-60" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-500" />
                  </span>
                  {profile.status}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-ink-200 bg-white/90 px-3 py-1.5 text-xs text-ink-600 backdrop-blur">
                  <MapPin size={13} aria-hidden="true" />
                  {profile.location}
                </span>
              </motion.div>

              <motion.p {...item(0.06)} className="mt-5 font-mono text-[11px] font-medium uppercase leading-relaxed tracking-[0.18em] text-accent-600 sm:text-xs">
                {profile.title}
                <span className="blink ml-1 inline-block h-[1.1em] w-[2px] translate-y-[0.2em] bg-accent-400" aria-hidden="true" />
              </motion.p>
            </div>

            <motion.div {...item(0.1)} className="shrink-0 lg:hidden">
              <motion.div animate={{ y: [0, -4, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}>
                <CpelChip className="w-[96px] sm:w-[112px]" />
              </motion.div>
            </motion.div>
          </div>

          <motion.h1 {...item(0.12)} className="mt-3 text-[2.75rem] font-semibold leading-[1.05] tracking-tight text-ink-900 sm:text-6xl lg:text-7xl">
            {profile.name}
          </motion.h1>

          {/* Experience, the first thing to notice after the name */}
          <motion.p {...item(0.18)} className="mt-5 flex items-center gap-4">
            <span className="text-4xl font-semibold leading-none tracking-tight text-accent-600 sm:text-5xl">{years}</span>
            <span className="h-10 w-px bg-accent-200" aria-hidden="true" />
            <span className="text-base font-medium leading-snug text-ink-700 sm:text-lg">
              Years of Engineering
              <br />
              Experience
            </span>
          </motion.p>

          <motion.ul {...item(0.24)} className="mt-6 flex max-w-xl flex-wrap gap-x-2.5 gap-y-2 font-mono text-[12.5px] text-ink-500 sm:text-[13px]" aria-label="Areas of expertise">
            {profile.focus.map((f, i) => (
              <li key={f} className="flex items-center gap-2.5">
                {f}
                {i < profile.focus.length - 1 && <span className="text-accent-300" aria-hidden="true">|</span>}
              </li>
            ))}
          </motion.ul>

          <motion.div {...item(0.3)} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href={profile.resume} download icon={Download}>
              Download Resume
            </Button>
            <Button href="#contact" variant="secondary" icon={Send}>
              Contact Me
            </Button>
          </motion.div>

          <motion.div {...item(0.36)} className="mt-4">
            <LinkedInConnect />
          </motion.div>
        </div>

        <div className="hidden justify-end lg:flex">
          <ChipPortrait src={profile.photo} alt={`Portrait of ${profile.name}`} />
        </div>
      </div>

      <div className="container-page relative pb-16 sm:pb-20">
        <Highlights />
      </div>
    </section>
  )
}
