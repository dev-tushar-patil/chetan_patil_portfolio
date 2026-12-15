import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, Linkedin, Loader2, Mail, MapPin, Phone, Send, TriangleAlert } from 'lucide-react'
import { profile } from '../../data/portfolio'
import { sendContactMessage } from '../../lib/contact'
import Button from '../ui/Button'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'
import CircuitBackground from '../graphics/CircuitBackground'

const details = [
  { icon: Mail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { icon: Linkedin, label: 'LinkedIn', value: profile.linkedin.replace(/^https?:\/\/(www\.)?/, ''), href: profile.linkedin, external: true },
  { icon: Phone, label: 'Phone', value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, '')}` },
  { icon: MapPin, label: 'Location', value: profile.location },
]

const Spinner = ({ className = '', ...props }) => <Loader2 {...props} className={`${className} animate-spin`} />

const emptyForm = { name: '', email: '', message: '' }

function validate({ name, email, message }) {
  const errors = {}
  if (!name.trim()) errors.name = 'Please enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) errors.email = 'Please enter a valid email address.'
  if (message.trim().length < 10) errors.message = 'Please write a message of at least 10 characters.'
  return errors
}

function Field({ id, label, error, textarea, ...props }) {
  const Tag = textarea ? 'textarea' : 'input'
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-ink-700">
        {label}
      </label>
      <Tag
        id={id}
        name={id}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`w-full rounded-xl border bg-white px-4 py-3 text-[15px] text-ink-900 placeholder:text-ink-400 transition focus:outline-none focus:ring-4 ${
          error ? 'border-red-300 focus:border-red-400 focus:ring-red-50' : 'border-ink-200 focus:border-accent-400 focus:ring-accent-100'
        } ${textarea ? 'min-h-[140px] resize-y' : ''}`}
        {...props}
      />
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  )
}

export default function Contact() {
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | sent | mailto | error

  const onChange = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }))
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    const found = validate(form)
    setErrors(found)
    if (Object.keys(found).length) return

    setStatus('sending')
    try {
      const result = await sendContactMessage(form)
      setStatus(result)
      if (result === 'sent') setForm(emptyForm)
    } catch (err) {
      console.error(err)
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="section relative overflow-hidden border-t border-ink-100">
      <div className="absolute inset-0 opacity-70 [mask-image:linear-gradient(to_bottom,transparent,black_40%,transparent)]">
        <CircuitBackground />
      </div>

      <div className="container-page relative">
        <SectionHeading
          index="06"
          eyebrow="Contact"
          title="Let's talk embedded."
          description="Open to conversations about embedded platforms, automotive software and architecture roles."
        />

        <div className="grid gap-8 lg:grid-cols-[1fr_1.35fr] lg:gap-12">
          <Reveal>
            <ul className="space-y-3">
              {details.map(({ icon: Icon, label, value, href, external }) => {
                const inner = (
                  <>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-accent-100 bg-accent-50 text-accent-600">
                      <Icon size={18} strokeWidth={1.8} aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-mono text-[11px] uppercase tracking-[0.14em] text-ink-500">{label}</span>
                      <span className="block truncate text-[15px] text-ink-800">{value}</span>
                    </span>
                  </>
                )
                return (
                  <li key={label}>
                    {href ? (
                      <a
                        href={href}
                        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                        className="card flex items-center gap-4 p-4"
                      >
                        {inner}
                      </a>
                    ) : (
                      <div className="card flex items-center gap-4 p-4">{inner}</div>
                    )}
                  </li>
                )
              })}
            </ul>
          </Reveal>

          <Reveal delay={0.08}>
            <form onSubmit={onSubmit} noValidate className="card card-blue card-still space-y-5 p-6 sm:p-8">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field id="name" label="Name" placeholder="Your name" autoComplete="name" value={form.name} onChange={onChange} error={errors.name} />
                <Field id="email" label="Email" type="email" placeholder="you@company.com" autoComplete="email" value={form.email} onChange={onChange} error={errors.email} />
              </div>
              <Field id="message" label="Message" textarea placeholder="How can I help?" value={form.message} onChange={onChange} error={errors.message} />

              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <Button type="submit" icon={status === 'sending' ? Spinner : Send} disabled={status === 'sending'}>
                  {status === 'sending' ? 'Sending…' : 'Send Message'}
                </Button>

                <AnimatePresence mode="wait">
                  {['sent', 'mailto', 'error'].includes(status) && (
                    <motion.p
                      key={status}
                      role="status"
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className={`flex items-center gap-2 text-sm ${status === 'error' ? 'text-red-600' : 'text-ink-600'}`}
                    >
                      {status === 'error' ? <TriangleAlert size={16} aria-hidden="true" /> : <CheckCircle2 size={16} className="text-accent-500" aria-hidden="true" />}
                      {status === 'sent' && 'Thanks, your message has been sent.'}
                      {status === 'mailto' && 'Your mail app should open with the message ready.'}
                      {status === 'error' && 'Something went wrong. Please email me directly.'}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
