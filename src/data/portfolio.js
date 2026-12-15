// All site content lives here. Edit this file to update the portfolio.

// Public files are served under the site's base path (e.g. /chetan_patil_portfolio/ on GitHub Pages).
// Falls back to '/' when this file is imported by the Node resume script.
const BASE = import.meta.env?.BASE_URL ?? '/'

export const profile = {
  name: 'Chetan Patil',
  title: 'Senior Embedded Software Engineer',
  focus: ['Embedded Linux', 'Firmware Development', 'RTOS', 'Zephyr', 'Yocto', 'BSP', 'C/C++', 'Automotive & Semiconductor'],
  location: 'Bangalore, India',
  status: 'Currently at Continental',
  experienceYears: '13+',
  photo: `${BASE}profile.jpg`,
  resume: `${BASE}Chetan_Patil_Resume.pdf`,
  // TODO: replace these placeholders with real contact details.
  email: 'your-email@example.com',
  phone: '+91 00000 00000',
  linkedin: 'https://www.linkedin.com/in/your-profile',
}

// Professional highlight cards shown directly under the hero introduction.
export const highlights = [
  { key: 'years', tag: 'SYS_UPTIME', value: '13+', caption: 'Years of Experience' },
  { key: 'domain', tag: 'DOMAIN', title: 'Automotive & Semiconductor', caption: 'Industry Domain' },
  { key: 'linux', tag: 'LINUX_FW', title: 'Embedded Linux & Firmware', caption: 'Core Expertise' },
  { key: 'products', tag: 'PRODUCT_DEV', title: 'Multiple Products', caption: 'Development Experiences' },
]

// "Engineering Beyond Code" identity card in the About section.
export const identity = {
  title: 'Engineering Beyond Code',
  rows: [
    { key: 'EXP', text: '13+ Years in Embedded Software' },
    { key: 'DOMAIN', text: 'Automotive & Semiconductor' },
    { key: 'STACK', text: 'Firmware & Embedded Linux' },
    { key: 'ARCH', text: 'Architecture & System Design' },
  ],
  tags: ['SYSTEMS_ENGINEERING', 'EMBEDDED_LINUX', 'CPEL'],
}

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
]

export const about = {
  paragraphs: [
    'I am an embedded software engineer with more than 13 years of experience building software that runs close to the hardware, from bootloaders and board support packages to production firmware and Embedded Linux platforms.',
    'My work spans the automotive and semiconductor industries, including instrument clusters, in-vehicle infotainment and driver-assistance systems. Today I work as a Senior Technical Architect at Continental, where I focus on software architecture and system design for automotive products.',
    'I have worked across the full software development lifecycle, from requirements and architecture through implementation, integration, validation and release, in both V-Model and Agile teams.',
  ],
  highlights: [
    { value: '13+', label: 'Years in embedded software' },
    { value: '4', label: 'Companies, automotive & semiconductor' },
    { value: 'SDLC', label: 'Requirements to release' },
    { value: 'V + Agile', label: 'Process models in practice' },
  ],
}

export const skills = [
  { key: 'programming', title: 'Programming', items: ['C', 'C++', 'Embedded C'] },
  { key: 'embedded', title: 'Embedded Systems', items: ['Embedded Linux', 'RTOS', 'BSP', 'Bootloader'] },
  { key: 'os', title: 'Operating Systems', items: ['Linux', 'Yocto', 'Zephyr'] },
  { key: 'protocols', title: 'Protocols', items: ['CAN', 'SPI', 'I2C', 'UART'] },
  { key: 'automotive', title: 'Automotive', items: ['ADAS', 'Adaptive Cruise Control', 'Automotive Software'] },
  { key: 'architecture', title: 'Architecture', items: ['Software Architecture', 'SOLID Principles', 'System Design'] },
]

// Ordered newest first. `assignment: true` marks a deputation that overlaps
// another role; it is shown separately and not counted toward total experience.
export const experience = [
  {
    company: 'Continental',
    roles: [
      { title: 'Senior Technical Architect', period: 'Jan 2024 – Present' },
      { title: 'Technical Architect', period: 'Feb 2021 – Jan 2024' },
      { title: 'Technical Specialist', period: 'Dec 2019 – Jan 2021' },
    ],
    summary: 'Software architecture and technical leadership for automotive embedded products.',
    tags: ['Automotive', 'Software Architecture', 'System Design'],
    current: true,
  },
  {
    company: 'BlackPepper Technologies Pvt. Ltd.',
    roles: [{ title: 'Senior Embedded Software Engineer', period: 'Aug 2017 – Nov 2019' }],
    project: 'Firmware Development for Digital Instrument Cluster',
    tags: ['Firmware', 'Instrument Cluster', 'Automotive'],
  },
  {
    company: 'Toshiba America Electronic Components, Inc.',
    roles: [{ title: 'Software Engineer', period: 'Apr 2016 – Sep 2016' }],
    project: 'Yocto Project and BSP knowledge transfer',
    tags: ['Yocto', 'BSP'],
    assignment: true,
    note: 'Assignment during Toshiba tenure',
  },
  {
    company: 'Toshiba',
    roles: [{ title: 'Software Engineer', period: 'Jul 2014 – Jul 2017' }],
    project: 'In-Vehicle Infotainment (IVI) using Audio-Video Bridging (AVB)',
    tags: ['IVI', 'AVB', 'Semiconductor'],
  },
  {
    company: 'Digisys Labs',
    roles: [{ title: 'Embedded Software Engineer', period: 'Oct 2012 – Jul 2014' }],
    project: 'Embedded systems for healthcare and industrial automation',
    tags: ['Embedded C', 'Healthcare', 'Industrial Automation'],
  },
]

export const education = [
  {
    institution: 'C-DAC, Bangalore',
    degree: 'Post Graduation Diploma',
    field: 'Embedded System Design',
    period: '2012',
  },
  {
    institution: 'Savitribai Phule Pune University',
    degree: 'Bachelor of Engineering',
    field: 'Electronics and Communications Engineering',
    period: '2007 – 2011',
  },
]

export const certifications = [
  { title: 'SOLID Principles: Introducing Software Architecture & Design', issuer: 'Udemy', year: '2024' },
  { title: 'Introduction to ChatGPT and Generative AI', issuer: 'Udemy', year: '2024' },
  { title: 'Post Graduation Diploma in Embedded System Design', issuer: 'C-DAC', year: '2012' },
]
