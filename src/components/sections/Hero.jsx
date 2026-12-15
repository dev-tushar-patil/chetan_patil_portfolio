import { motion } from 'framer-motion'
import { ArrowDown, Download, MapPin, Send } from 'lucide-react'
import { profile } from '../../data/portfolio'
import Button from '../ui/Button'
import ChipPortrait from '../graphics/ChipPortrait'
import CircuitBackground from '../graphics/CircuitBackground'

const ease = [0.22, 1, 0.36, 1]
const item = (delay) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease },
})

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-16" aria-label="Introduction">
      {/* Background circuitry; masked so it fades out behind the headline on large screens */}
      <div className="absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)] lg:[mask-image:radial-gradient(ellipse_at_72%_50%,black_25%,transparent_70%)]" aria-hidden="true">
        <div className="dot-grid absolute inset-0 opacity-60" />
      </div>
      <div className="absolute inset-x-0 bottom-0 top-16 [mask-image:linear-gradient(to_bottom,transparent,black_12%,black_70%,transparent)] lg:[mask-image:linear-gradient(to_bottom,transparent,black_10%,black_88%,transparent)]" aria-hidden="true">
        <CircuitBackground variant="hero" />
      </div>

      <div className="container-page relative grid min-h-[calc(100svh-4rem)] items-center gap-14 py-16 lg:grid-cols-[1.15fr_1fr] lg:gap-10 lg:py-20">
        <div className="order-2 text-center lg:order-1 lg:text-left">
          <motion.p {...item(0)} className="mb-6 inline-flex items-center gap-2 rounded-full border border-ink-200 bg-white/80 px-3 py-1.5 text-xs text-ink-600 backdrop-blur">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-500" />
            </span>
            <MapPin size={13} aria-hidden="true" />
            {profile.location}
          </motion.p>

          <motion.h1 {...item(0.08)} className="text-5xl font-semibold tracking-tight text-ink-900 sm:text-6xl lg:text-7xl">
            {profile.name}
          </motion.h1>

          <motion.p {...item(0.16)} className="mt-4 text-xl font-medium text-ink-600 sm:text-2xl">
            {profile.title}
            <span className="blink ml-1 inline-block h-[0.9em] w-[3px] translate-y-[0.12em] rounded-sm bg-accent-400" aria-hidden="true" />
          </motion.p>

          <motion.ul {...item(0.24)} className="mx-auto mt-7 flex max-w-xl flex-wrap justify-center gap-x-2.5 gap-y-2 font-mono text-[13px] text-ink-500 lg:mx-0 lg:justify-start" aria-label="Areas of expertise">
            {profile.focus.map((f, i) => (
              <li key={f} className="flex items-center gap-2.5">
                {f}
                {i < profile.focus.length - 1 && <span className="text-accent-300" aria-hidden="true">|</span>}
              </li>
            ))}
          </motion.ul>

          <motion.div {...item(0.32)} className="mt-10 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
            <Button href={profile.resume} download icon={Download}>
              Download Resume
            </Button>
            <Button href="#contact" variant="secondary" icon={Send}>
              Contact Me
            </Button>
          </motion.div>
        </div>

        <div className="order-1 flex justify-center lg:order-2 lg:justify-end">
          <ChipPortrait src={profile.photo} alt={`Portrait of ${profile.name}`} />
        </div>
      </div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 font-mono text-[11px] text-ink-400 transition hover:text-accent-600 lg:flex"
        aria-label="Scroll to About section"
      >
        scroll
        <motion.span animate={{ y: [0, 4, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}>
          <ArrowDown size={14} />
        </motion.span>
      </motion.a>
    </section>
  )
}
