import Reveal from './Reveal'

export default function SectionHeading({ index, eyebrow, title, description }) {
  return (
    <Reveal className="mb-12 max-w-2xl sm:mb-14">
      <p className="mb-3 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-accent-600">
        <span className="text-ink-400">{index}</span>
        <span className="flex items-center" aria-hidden="true">
          <span className="h-px w-6 bg-accent-300" />
          <span className="h-px w-2 origin-left rotate-[-35deg] bg-accent-300" />
          <span className="-ml-px -mt-[9px] h-[7px] w-[7px] rounded-full border border-accent-400 bg-white" />
        </span>
        {eyebrow}
      </p>
      <h2 className="text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl">{title}</h2>
      {description && <p className="mt-4 text-base leading-relaxed text-ink-500">{description}</p>}
    </Reveal>
  )
}
