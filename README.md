# AstraLoom website

React (Vite) + React Router site for AstraLoom.

## Run it

```bash
npm install
npm run dev       # local dev server at http://localhost:5173
npm run build     # production build in dist/
npm run preview   # serve the production build
```

## Where to edit things

| What | File |
| --- | --- |
| Email, phone, address, hours, social links, nav | `src/site.js` |
| Services, engagement models, tools, FAQs | `src/data/services.js` |
| Case studies and industries | `src/data/work.js` |
| Values, team, process steps | `src/data/company.js` |
| Perks, hiring steps, work authorization options | `src/data/careers.js` |
| Open roles (job posts) | Admin dashboard at `/admin` |
| Colors, spacing, all styles | `src/styles/global.css` |

Search the project for `TODO` to find every placeholder that still needs real content.

## Careers and admin dashboard

Job posts, job applications (with resume upload), and the admin dashboard use the careers API
in `../../astraloom_backend`. Start it first (`npm run dev` there), then run this site; Vite
proxies `/api` to `http://127.0.0.1:5000`.

| Route | What |
| --- | --- |
| `/join` | Open roles from the API, plus an open application form |
| `/join/:slug` | Job details and the apply form |
| `/admin` | Admin sign in |
| `/admin/dashboard` | Manage applicants (`?tab=applicants`) and job posts (`?tab=jobs`) |

In production set `VITE_API_URL` to the deployed API (see `.env.example`).

## Contact form

The Contact form POSTs JSON to `VITE_FORM_ENDPOINT` (copy `.env.example` to `.env`).
A form service such as Formspree works, or your own API. Without an endpoint, it only
simulates success in `npm run dev` and shows an error in production builds.

## Deploying on Vercel

`vercel.json` serves `index.html` for every route. Set the project root to this folder and set
`VITE_API_URL` to the careers API, for example `https://astraloom-api.vercel.app/api`, then redeploy.
The API setup is in `../../astraloom_backend/README.md`.
