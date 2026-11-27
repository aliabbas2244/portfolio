# Cinematic MERN Portfolio

A scroll-driven portfolio for Ali Abbas rebuilt around pcmp.jp's actual design language: a sticky compressed-type hero, palette-shifting sections, masked SplitText-style reveals, clip-path service wipes, a hover-following work preview, creator grid, circle motifs and a two-column editorial contact form — all in the original dark + orange theme.

```text
portfolio/
├── backend/    Express + MongoDB Atlas API (contact messages)
└── frontend/   React + Vite cinematic experience
```

## Quick start

**Backend**

```bash
cd backend
npm install
copy .env.example .env   # Windows: copy | macOS/Linux: cp
# set MONGO_URI to your MongoDB Atlas connection string
npm run dev
```

**Frontend** (new terminal)

```bash
cd frontend
npm install
copy .env.example .env
npm run dev
```

Open http://localhost:5173. The API runs on http://localhost:5000.

> No MongoDB URI yet? The backend still works — messages are kept in memory so you can test the form.

## Before you publish

1. `frontend/src/config/site.js` — all copy, links and image URLs live here.
2. `backend/.env` — set `MONGO_URI` and a strong Atlas username/password. Never commit this file.
3. In Vercel, add `MONGO_URI` as a project environment variable for Production and Preview. `CLIENT_URL` is optional; Vercel URLs are allowed by CORS automatically.
4. The frontend calls `/api` on the same origin. Vite proxies it to `http://localhost:5000` locally; Vercel Services routes it to the Express service in production.

## Deploy

The repo is connected to Vercel as two services: `frontend/` (Vite) and `backend/` (Express). `vercel.json` routes `/api/*` to the backend and everything else to the frontend. Pushes to `main` deploy automatically.

- GitHub: https://github.com/aliabbas2244/portfolio
- Live site: https://portfolio-nine-ochre-84.vercel.app

## Motion notes

- The hero opens with a PCMP-style "Click for Sound" cue: floating code/component tokens react to the pointer with synthesized mechanical-key/component clicks via Web Audio. Nothing plays until you click.
- The hero is `position: sticky` and fades out as the content flow arrives — the same sticky-hero pattern as PCMP.
- Sections swap the page palette (dark → off-white → dark) as they enter; there is no gate, portal, brickfall or hack sequence.
- Headings use masked line/word/character reveals driven by GSAP ScrollTrigger (`frontend/src/components/Reveal.jsx`), matching PCMP's SplitText treatment.
- Service images wipe in with clip-path scrubs; selected-work rows reveal a cursor-following screenshot preview on hover.
- Rotating circle/capsule motifs, partner fade-zoom, creator grid entrance and large outlined footer wordmark carry the PCMP-inspired visual language.
- The header is a glass bar that expands into a compressed full menu; links use Lenis for smooth in-page scrolling.
- `prefers-reduced-motion` is respected: GSAP reveals and CSS loops are skipped entirely.
- Cloudinary holds the two live project screenshots; `backend/scripts/upload-preview.mjs` can upload more.

## API

| Method | Route | Description |
| --- | --- | --- |
| GET | `/api/health` | Status + database mode |
| POST | `/api/contact` | Save a message (name, email, message, optional company/role/country, honeypot `website`) |

Rate limited to 8 submissions/hour per IP.
