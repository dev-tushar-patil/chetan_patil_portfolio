import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Briefcase, Download, Mail, X } from 'lucide-react'
import { profile } from '../../data/portfolio'

function RobotFace({ className = '' }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <line x1="24" y1="6" x2="24" y2="12" className="stroke-ink-700" strokeWidth="2" strokeLinecap="round" />
      <circle cx="24" cy="5" r="2.5" className="fill-accent-400">
        <animate attributeName="opacity" values="1;0.35;1" dur="2.4s" repeatCount="indefinite" />
      </circle>
      <rect x="9" y="12" width="30" height="24" rx="8" className="fill-white stroke-ink-800" strokeWidth="2" />
      <rect x="13" y="17" width="22" height="13" rx="5" className="fill-ink-900" />
      <rect x="17.5" y="21" width="4" height="5" rx="2" className="robot-eye fill-accent-300" />
      <rect x="26.5" y="21" width="4" height="5" rx="2" className="robot-eye fill-accent-300" />
      <path d="M6 22v6M42 22v6" className="stroke-ink-700" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M18 40h12" className="stroke-ink-300" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

const actions = [
  { label: 'Download resume', href: profile.resume, icon: Download, download: true },
  { label: 'View experience', href: '#experience', icon: Briefcase },
  { label: 'Get in touch', href: '#contact', icon: Mail },
]

// A small, optional helper bot with quick links. Stays out of the way until clicked.
export default function RobotAssistant() {
  const [open, setOpen] = useState(false)
  const [visible, setVisible] = useState(false)
  const ref = useRef(null)

  // Appear only after the hero, so it never covers the main call-to-action buttons.
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.6)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!visible) setOpen(false)
  }, [visible])

  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    const onClick = (e) => ref.current && !ref.current.contains(e.target) && setOpen(false)
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClick)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onClick)
    }
  }, [open])

  return (
    <div ref={ref} className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3 sm:bottom-7 sm:right-7">
      <AnimatePresence>
        {open && (
          <motion.div
            id="robot-panel"
            initial={{ opacity: 0, y: 8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.97 }}
            transition={{ duration: 0.2 }}
            className="w-64 rounded-2xl border border-ink-200 bg-white/95 p-4 shadow-lift backdrop-blur"
          >
            <div className="mb-3 flex items-start justify-between gap-2">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent-600">assistant.bot</p>
                <p className="mt-1 text-sm text-ink-700">Hi there. Where would you like to go?</p>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="rounded-md p-1 text-ink-400 transition hover:bg-ink-100 hover:text-ink-700"
                aria-label="Close assistant"
              >
                <X size={16} />
              </button>
            </div>
            <ul className="space-y-1.5">
              {actions.map(({ label, href, icon: Icon, download }) => (
                <li key={label}>
                  <a
                    href={href}
                    download={download || undefined}
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-2.5 rounded-lg border border-ink-100 px-3 py-2 text-sm text-ink-700 transition hover:border-accent-200 hover:bg-accent-50 hover:text-ink-900"
                  >
                    <Icon size={15} className="text-accent-600" aria-hidden="true" />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
      {visible && (
      <motion.button
        key="robot"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 12 }}
        transition={{ duration: 0.35 }}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="robot-panel"
        aria-label={open ? 'Close quick links assistant' : 'Open quick links assistant'}
        className="flex h-14 w-14 items-center justify-center rounded-2xl border border-ink-200 bg-white shadow-lift transition-colors hover:border-accent-300"
      >
        <RobotFace className="h-10 w-10" />
      </motion.button>
      )}
      </AnimatePresence>
    </div>
  )
}
