# Render Hue — Frontend

Cinematic agency website for **Render Hue** (web applications, graphic design,
AI automation with n8n, and Absolute Guider consulting).

This is the **frontend only** (React + Vite + GSAP). Backend (Express +
PostgreSQL) is not wired up yet — the contact form currently shows a
placeholder confirmation instead of actually sending data anywhere.

## Stack

- React 19 + Vite
- React Router (multi-page: Home, Services, Portfolio, About, Contact)
- GSAP + ScrollTrigger (scroll animations, pinned zoom transitions)
- Lenis (smooth scroll)

## Run it locally

```bash
npm install
npm run dev
```

Then open the URL shown in the terminal (usually `http://localhost:5173`).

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

## What's next

- Express + PostgreSQL backend: contact form storage, admin panel
  (login-protected) to manage Services and Portfolio entries
- Replace placeholder portfolio gradients with real project images
- Connect Contact page form to the backend once it exists
