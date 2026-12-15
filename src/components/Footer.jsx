import { ArrowUp } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t border-ink-200/80">
      <div className="container-page flex flex-col items-center justify-between gap-3 py-8 sm:flex-row">
        <p className="text-sm text-ink-500">© 2026 Chetan Patil. All Rights Reserved.</p>
        <a href="#top" className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-400 transition hover:text-accent-600">
          <ArrowUp size={13} aria-hidden="true" /> back to top
        </a>
      </div>
    </footer>
  )
}
