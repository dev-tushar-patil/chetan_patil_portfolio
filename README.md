# Chetan Patil – Portfolio

Single-page portfolio for Chetan Patil, Senior Embedded Software Engineer.
Live: https://dev-tushar-patil.github.io/chetan_patil_portfolio/

Built with React, Vite, Tailwind CSS, Framer Motion and Lucide icons.

## Develop

```bash
npm install
npm run dev
```

## Update content

All text lives in `src/data/portfolio.js`.

- **Photo:** add `public/profile.jpg` (square works best). Until then the chip shows the CPEL mark.
- **Resume:** replace `public/Chetan_Patil_Resume.pdf`, or regenerate the plain version from the data file with `npm run resume`.
- **Contact form:** copy `.env.example` to `.env` and add EmailJS keys. Without them the form opens the visitor's mail app.
  For the live site, add the same keys as repository secrets and pass them to the build step in `.github/workflows/deploy.yml`.

## Deploy

Every push to `main` builds the site and publishes it to the `gh-pages` branch (GitHub Pages).
