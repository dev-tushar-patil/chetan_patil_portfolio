import { profile } from '../data/portfolio'

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

export const emailJsConfigured = Boolean(SERVICE_ID && TEMPLATE_ID && PUBLIC_KEY)

/**
 * Sends the contact form.
 * - With EmailJS env vars set: sends through EmailJS. The template should use
 *   {{from_name}}, {{from_email}}, {{message}} (and optionally {{reply_to}}).
 * - Without them: opens the visitor's mail app with the message pre-filled.
 * Resolves to 'sent' or 'mailto'.
 */
export async function sendContactMessage({ name, email, message }) {
  if (emailJsConfigured) {
    const { default: emailjs } = await import('@emailjs/browser')
    await emailjs.send(
      SERVICE_ID,
      TEMPLATE_ID,
      { from_name: name, from_email: email, reply_to: email, message },
      { publicKey: PUBLIC_KEY },
    )
    return 'sent'
  }

  const subject = encodeURIComponent(`Portfolio enquiry from ${name}`)
  const body = encodeURIComponent(`${message}\n\n${name}\n${email}`)
  window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
  return 'mailto'
}
