# BUILD MATION — Landing Page

Multi-language landing page (UZ / RU / EN) for demo requests. No login — collect leads only.

## Stack

- **React** (Vite) + TypeScript
- **react-i18next** — i18n
- **react-router-dom** — routes `/uz`, `/ru`, `/en`
- **Framer Motion** — animations
- **Netlify** — deploy + serverless function for form → Google Sheets

## Scripts

| Command      | Description              |
|-------------|--------------------------|
| `npm run dev` | Start dev server       |
| `npm run build` | Production build     |
| `npm run preview` | Preview production build |

## Local development

- **Dev server:** `npm run dev` — app at `http://localhost:5173`
- **Form submission:** For local testing, run `netlify dev` so `/.netlify/functions/submit-demo` is available. Otherwise the form will 404 in dev.

## Deployment (Netlify)

1. Connect the repo to Netlify.
2. Build settings:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
   - **Functions directory:** `netlify/functions`
3. Set env var `GOOGLE_SHEETS_WEBHOOK_URL` (see [Google Sheets setup](./docs/GOOGLE_SHEETS_SETUP.md)).
4. Deploy.

## URLs

- `/` → redirects to `/uz`
- `/uz` — Uzbek (default)
- `/ru` — Russian
- `/en` — English

Language switcher in header switches without full reload.

## Project structure

```
src/
  components/   # Header, PageMeta
  sections/     # Hero, Problem, Solution, Features, Workflow, DemoForm, Trust, FinalCTA, Footer
  i18n/         # react-i18next config + locales (uz, ru, en)
  hooks/        # useLanguageFromPath
  assets/
netlify/
  functions/    # submit-demo (forwards to Google Apps Script)
```

## Google Sheets (private)

Form data is sent to a Netlify Function, which POSTs to a **Google Apps Script Web App**. The sheet stays private. Full steps: [docs/GOOGLE_SHEETS_SETUP.md](./docs/GOOGLE_SHEETS_SETUP.md).
