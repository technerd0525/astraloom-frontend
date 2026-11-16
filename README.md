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
| Open roles, perks, hiring steps | `src/data/careers.js` |
| Colors, spacing, all styles | `src/styles/global.css` |

Search the project for `TODO` to find every placeholder that still needs real content.

## Forms

The Contact and Join us forms POST JSON to `VITE_FORM_ENDPOINT` (copy `.env.example` to `.env`).
A form service such as Formspree works, or your own API. Without an endpoint, forms only
simulate success in `npm run dev` and show an error in production builds.

## Deploying

This is a single-page app, so the host must serve `index.html` for every route
(e.g. Netlify `_redirects`: `/* /index.html 200`, or Vercel rewrites).
