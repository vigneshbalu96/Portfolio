# Vignesh Balusamy — Portfolio (Node.js + Tailwind CSS)

A terminal / cyberpunk themed portfolio for **Vignesh Balusamy**, Technical Product Manager.
Built with **Express (Node.js)** + **Tailwind CSS**, inspired by a matrix-green developer-portfolio aesthetic.

## Stack
- **Node.js / Express** — serves the site + a `/api/contact` endpoint
- **Tailwind CSS** (CLI build) — compiled from `src/input.css` → `public/css/style.css`
- Vanilla JS — preloader, reveal-on-scroll, counters, mobile menu, contact form

## Project structure
```
portfolio/
├── server.js              # Express server
├── package.json
├── tailwind.config.js
├── src/input.css          # Tailwind source (+ custom components/effects)
├── public/
│   ├── index.html         # the site
│   ├── css/style.css      # built Tailwind (generated)
│   ├── js/main.js
│   └── *.pdf              # résumés (place here to enable downloads)
└── render.yaml            # Render deploy blueprint
```

## Run locally
```bash
cd portfolio
npm install
npm run build:css     # compile Tailwind
npm start             # http://localhost:3000
```
While editing styles, run `npm run watch:css` in a second terminal for live rebuilds.

## Deploy to Render
1. Push this folder to a GitHub repo.
2. Render → **New +** → **Blueprint** → connect the repo (uses `render.yaml`), **Apply**.
   - Or **Web Service** manually: Build `npm install && npm run build:css`, Start `node server.js`.
3. Live at `https://<name>.onrender.com`.

Also works on **Vercel** (Node server) or any Node host.

## Notes
- The résumé download links expect `public/Vignesh_Balusamy_Resume.pdf` (and ATS variant). Copy your latest PDFs into `public/`.
- **ReputeX AI** / **Denew AI** use `reputexai.com` / `denewai.com` with placeholder copy — confirm real domains/descriptions.
- The contact form logs messages server-side. To actually email them, wire an email service (e.g. Nodemailer/Resend) in `server.js`'s `/api/contact` handler.
