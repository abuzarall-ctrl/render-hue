# Render Hue — Frontend

Cinematic agency website for **Render Hue** (web applications, graphic design,
AI automation with n8n, and Absolute Guider consulting).

The frontend is backed by an Express API with optional PostgreSQL persistence.
The contact form stores submissions when `DATABASE_URL` is configured, and the
portfolio reads published records from PostgreSQL with a static fallback.

## Stack

- React 19 + Vite
- React Router (multi-page: Home, Services, Portfolio, About, Contact)
- GSAP + ScrollTrigger (scroll animations, pinned zoom transitions)
- Lenis (smooth scroll)
- Express + PostgreSQL API

## Run it locally

```bash
npm install
npm run dev
```

Then open the URL shown in the terminal (usually `http://localhost:5173`).

To run the API locally, copy `.env.example` to `.env`, configure
`DATABASE_URL`, initialize `db/init.sql`, then run:

```bash
npm run start:api
```

For the complete frontend, API, and PostgreSQL stack:

```bash
docker compose up --build
```

The API exposes `GET /api/health`, `GET /api/portfolio`, and
`POST /api/contact`.

## Build for production

```bash
npm run build
```

Output goes to the `dist/` folder — you can deploy that to any static host
(Vercel, Netlify, etc.) once you're ready.

## Project structure

```
src/
  components/        Navbar, Footer, HueScanner (signature scroll bar), Layout
  components/home/   Hero, ServicesPreview, Process, PortfolioPreview, CTA
  pages/             Home, Services, Portfolio, About, Contact
  lib/                Lenis smooth-scroll provider
  styles/tokens.css   Design tokens (colors, type, spacing)
```

## Launch checklist

- Set `DATABASE_URL`, `FRONTEND_ORIGIN`, and `NODE_ENV` in production.
- Replace the seeded portfolio descriptions and testimonial copy with approved
  client content and supply media URLs in `portfolio_projects.media_url`.
- Run `npm run lint` and `npm run build` before deployment.
- Verify `/api/health`, contact submission delivery, keyboard navigation, and
  reduced-motion behavior on the deployed environment.
