// Builds public/Chetan_Patil_Resume.pdf from src/data/portfolio.js.
// No dependencies: writes a plain PDF 1.4 file using the built-in Helvetica fonts.
// Run with `npm run resume`. Replace the output with a designed resume any time;
// the site only needs a PDF at the path set in profile.resume.

import { writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { about, certifications, education, experience, profile, skills } from '../src/data/portfolio.js'

const PAGE_W = 595 // A4 in points
const PAGE_H = 842
const MARGIN = 54
const TEXT_W = PAGE_W - MARGIN * 2

const ascii = (s) =>
  s
    .replace(/[–—]/g, '-')
    .replace(/[‘’]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/…/g, '...')
    .replace(/[^\x20-\x7E]/g, '')
const esc = (s) => ascii(s).replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)')

// Rough Helvetica width: good enough for word wrapping.
const widthOf = (s, size) => s.length * size * 0.5

function wrap(text, size, width = TEXT_W) {
  const words = ascii(text).split(/\s+/)
  const lines = []
  let line = ''
  for (const w of words) {
    const next = line ? `${line} ${w}` : w
    if (widthOf(next, size) > width && line) {
      lines.push(line)
      line = w
    } else line = next
  }
  if (line) lines.push(line)
  return lines
}

const pages = [[]]
let y = PAGE_H - MARGIN
const ops = () => pages[pages.length - 1]

function ensure(space) {
  if (y - space < MARGIN) {
    pages.push([])
    y = PAGE_H - MARGIN
  }
}

function text(str, { size = 10, bold = false, x = MARGIN, color = '0.2 0.23 0.27' } = {}) {
  ops().push(`BT /${bold ? 'F2' : 'F1'} ${size} Tf ${color} rg ${x} ${y.toFixed(1)} Td (${esc(str)}) Tj ET`)
}

function rightText(str, size = 9) {
  const x = PAGE_W - MARGIN - widthOf(ascii(str), size)
  text(str, { size, x, color: '0.45 0.48 0.53' })
}

function paragraph(str, size = 10, indent = 0) {
  for (const line of wrap(str, size, TEXT_W - indent)) {
    ensure(size + 4)
    text(line, { size, x: MARGIN + indent })
    y -= size + 4
  }
}

function heading(str) {
  ensure(40)
  y -= 10
  text(str.toUpperCase(), { size: 10, bold: true, color: '0.17 0.42 0.72' })
  y -= 6
  ops().push(`0.8 0.89 0.99 RG 0.8 w ${MARGIN} ${y.toFixed(1)} m ${PAGE_W - MARGIN} ${y.toFixed(1)} l S`)
  y -= 14
}

// --- Content ---
text(profile.name, { size: 22, bold: true, color: '0.04 0.06 0.08' })
y -= 18
text(profile.title, { size: 12, color: '0.29 0.33 0.38' })
y -= 15
text([profile.location, profile.email, profile.phone].join('   |   '), { size: 9, color: '0.45 0.48 0.53' })
y -= 12
text(profile.linkedin, { size: 9, color: '0.45 0.48 0.53' })
y -= 8

heading('Profile')
about.paragraphs.forEach((p) => {
  paragraph(p)
  y -= 4
})

heading('Technical Skills')
skills.forEach((s) => {
  ensure(14)
  text(`${s.title}:`, { size: 10, bold: true })
  const lines = wrap(s.items.join(', '), 10, TEXT_W - 130)
  lines.forEach((l, i) => {
    if (i) ensure(14)
    text(l, { size: 10, x: MARGIN + 130 })
    y -= 14
  })
})

heading('Professional Experience')
experience.forEach((job) => {
  ensure(50)
  text(job.company + (job.assignment ? `  (${job.note})` : ''), { size: 11, bold: true, color: '0.04 0.06 0.08' })
  y -= 15
  job.roles.forEach((r) => {
    ensure(14)
    text(r.title, { size: 10 })
    rightText(r.period)
    y -= 14
  })
  if (job.summary) paragraph(job.summary)
  if (job.project) paragraph(`Project: ${job.project}`)
  y -= 8
})

heading('Education')
education.forEach((e) => {
  ensure(30)
  text(`${e.degree} - ${e.field}`, { size: 10, bold: true })
  rightText(e.period)
  y -= 14
  text(e.institution, { size: 10 })
  y -= 18
})

heading('Certifications')
certifications.forEach((c) => {
  ensure(14)
  text(`${c.title} - ${c.issuer}`, { size: 10 })
  rightText(c.year)
  y -= 15
})

// --- Serialize ---
const objects = []
const add = (body) => objects.push(body) // object number = index + 1

add('<< /Type /Catalog /Pages 2 0 R >>')
add('') // pages, filled in below
add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>')
add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>')

const pageRefs = []
for (const content of pages) {
  const stream = content.join('\n')
  add(`<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`)
  const contentRef = objects.length
  add(
    `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PAGE_W} ${PAGE_H}] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${contentRef} 0 R >>`,
  )
  pageRefs.push(`${objects.length} 0 R`)
}
add(`<< /Title (${esc(profile.name)} - Resume) /Author (${esc(profile.name)}) >>`)
const infoRef = objects.length
objects[1] = `<< /Type /Pages /Kids [${pageRefs.join(' ')}] /Count ${pageRefs.length} >>`

let pdf = '%PDF-1.4\n'
const offsets = []
objects.forEach((body, i) => {
  offsets.push(pdf.length)
  pdf += `${i + 1} 0 obj\n${body}\nendobj\n`
})
const xref = pdf.length
pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`
pdf += offsets.map((o) => `${String(o).padStart(10, '0')} 00000 n \n`).join('')
pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R /Info ${infoRef} 0 R >>\nstartxref\n${xref}\n%%EOF\n`

const out = fileURLToPath(new URL('../public/Chetan_Patil_Resume.pdf', import.meta.url))
writeFileSync(out, pdf, 'latin1')
console.log(`Wrote ${out} (${pages.length} page${pages.length > 1 ? 's' : ''})`)
