import { ArrowUpRight } from 'lucide-react'
import { profile } from '../../data/portfolio'

// LinkedIn's "in" mark, filled, for the brand-blue tile.
function LinkedInMark({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4v11H3v-11zM9.5 9.75h3.8v1.6h.05c.53-1 1.83-1.95 3.77-1.95 4.03 0 4.78 2.6 4.78 6v5.35h-4v-4.75c0-1.13-.02-2.6-1.6-2.6-1.6 0-1.85 1.25-1.85 2.52v4.83h-4v-11z" />
    </svg>
  )
}

export default function LinkedInConnect({ className = '' }) {
  return (
    <a
      href={profile.linkedin}
      target="_blank"
      rel="noopener noreferrer"
      className={`group flex items-center gap-3 rounded-xl border border-ink-200 bg-white/90 py-2.5 pl-2.5 pr-4 backdrop-blur transition duration-300 hover:-translate-y-[2px] hover:border-[#0A66C2]/35 hover:shadow-glow sm:inline-flex ${className}`}
    >
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0A66C2] text-white">
        <LinkedInMark className="h-5 w-5" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-ink-500">Professional network</span>
        <span className="block text-sm font-medium text-ink-900">Connect with me on LinkedIn</span>
      </span>
      <ArrowUpRight size={16} className="shrink-0 text-ink-400 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0A66C2]" aria-hidden="true" />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  )
}
