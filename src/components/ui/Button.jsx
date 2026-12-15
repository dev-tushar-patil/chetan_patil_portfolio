const variants = {
  primary: 'bg-ink-900 text-white hover:bg-ink-800 shadow-soft hover:shadow-lift',
  secondary: 'border border-ink-200 bg-white text-ink-900 hover:border-accent-300 hover:bg-accent-50',
}

// Renders an <a> when `href` is given, otherwise a <button>.
export default function Button({ href, variant = 'primary', icon: Icon, children, className = '', ...props }) {
  const classes = `group inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-medium transition duration-200 disabled:cursor-not-allowed disabled:opacity-60 ${variants[variant]} ${className}`
  const content = (
    <>
      {Icon && <Icon size={16} strokeWidth={2} className="transition-transform duration-200 group-hover:-translate-y-px" aria-hidden="true" />}
      {children}
    </>
  )
  return href ? (
    <a href={href} className={classes} {...props}>
      {content}
    </a>
  ) : (
    <button className={classes} {...props}>
      {content}
    </button>
  )
}
