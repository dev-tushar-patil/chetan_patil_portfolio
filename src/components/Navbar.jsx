import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Download, Menu, X } from 'lucide-react'
import { navLinks, profile } from '../data/portfolio'
import useActiveSection from '../hooks/useActiveSection'

const sectionIds = ['top', ...navLinks.map((l) => l.id)]

function Logo() {
  return (
    <a href="#top" className="flex items-center gap-2.5" aria-label="Chetan Patil, back to top">
      <span className="relative flex h-8 items-center justify-center rounded-lg bg-ink-900 px-2 text-[10.5px] font-semibold tracking-[0.12em] text-white shadow-[0_0_0_1px_rgba(120,177,238,0.35),0_0_12px_rgba(74,144,222,0.25)]">
        CPEL
        <span className="absolute -left-[3px] top-1/2 h-3 w-[3px] -translate-y-1/2 rounded-l bg-accent-300" aria-hidden="true" />
        <span className="absolute -right-[3px] top-1/2 h-3 w-[3px] -translate-y-1/2 rounded-r bg-accent-300" aria-hidden="true" />
      </span>
      <span className="whitespace-nowrap text-[15px] font-semibold tracking-tight text-ink-900">Chetan Patil</span>
    </a>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const active = useActiveSection(sectionIds)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onResize = () => window.innerWidth >= 1024 && setOpen(false)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open ? 'border-b border-ink-200/70 bg-white/85 backdrop-blur-md' : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav className="container-page flex h-16 items-center justify-between" aria-label="Primary">
        <Logo />

        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={active === id ? 'true' : undefined}
                className={`relative rounded-md px-3 py-2 text-sm transition-colors ${
                  active === id ? 'text-ink-900' : 'text-ink-500 hover:text-ink-900'
                }`}
              >
                {label}
                {active === id && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-x-3 -bottom-px h-[2px] rounded-full bg-accent-400"
                    transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                  />
                )}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={profile.resume}
            download
            className="hidden items-center gap-1.5 rounded-lg border border-ink-200 bg-white px-3.5 py-2 text-sm font-medium text-ink-900 transition hover:border-accent-300 hover:bg-accent-50 sm:inline-flex"
          >
            <Download size={14} aria-hidden="true" />
            Resume
          </a>
          <button
            onClick={() => setOpen((v) => !v)}
            className="rounded-lg p-2 text-ink-700 transition hover:bg-ink-100 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden lg:hidden"
          >
            <ul className="container-page space-y-1 pb-5 pt-1">
              {navLinks.map(({ id, label }) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    onClick={() => setOpen(false)}
                    className={`block rounded-lg px-3 py-2.5 text-[15px] transition ${
                      active === id ? 'bg-accent-50 text-ink-900' : 'text-ink-600 hover:bg-ink-50'
                    }`}
                  >
                    {label}
                  </a>
                </li>
              ))}
              <li className="pt-2">
                <a
                  href={profile.resume}
                  download
                  className="flex items-center justify-center gap-2 rounded-lg bg-ink-900 px-3 py-2.5 text-sm font-medium text-white"
                >
                  <Download size={15} aria-hidden="true" /> Download Resume
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
