# DataTrace

DataTrace is a modern, browser-based privacy intelligence website built with Next.js App Router and Tailwind CSS. Users can scan an email address and optional phone number, view likely breach exposure, review a privacy score, and export a PDF report.

## What ships in this MVP

- Responsive SaaS landing page with SEO-friendly metadata
- Dedicated scan flow with loading animation and validation
- Results dashboard with privacy score, risk badge, exposure list, and recommendations
- Have I Been Pwned integration with deterministic mock fallback mode
- API rate limiting, secure environment variables, and bot-protection placeholder
- Light and dark mode support
- PDF export action and share-link placeholder
- Privacy, terms, and contact/support pages

## Tech stack

- Next.js 16 App Router
- React 19
- Tailwind CSS v4
- Node.js API routes
- `next-themes` for theme switching
- `jspdf` for report export
- `lucide-react` icons

## Project structure

```text
app/
  api/
    scan/
  contact/
  privacy/
  results/
  scan/
components/
hooks/
styles/
utils/
  security/
```

## Privacy and security notes

- Raw emails are not stored in generated reports.
- The app hashes identifiers for internal report handling and browser-stored results.
- When the live HIBP integration is enabled, the plain email is sent server-side over HTTPS because HIBP account lookups do not support hashed identifiers.
- The current rate limiter is an in-memory MVP implementation. For production at scale, replace it with Redis or another shared store.
- The bot-protection flow is a placeholder hook. Wire it to Cloudflare Turnstile, hCaptcha, or a similar service before launch.
- DataTrace does not guarantee complete internet-wide discovery of personal data exposure.

## Local setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy environment variables:

   ```bash
   cp .env.example .env.local
   ```

   On Windows PowerShell:

   ```powershell
   Copy-Item .env.example .env.local
   ```

3. Optionally add a real `HIBP_API_KEY` and custom `HIBP_USER_AGENT`.

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000).

## Live breach intelligence

If `HIBP_API_KEY` is present, DataTrace calls:

- `GET https://haveibeenpwned.com/api/v3/breachedaccount/{account}?truncateResponse=false&includeUnverified=false`

If the request fails or no API key is configured, the app switches to demo-mode fallback data while clearly labeling the report source.

## Scoring model

The privacy score starts at 100 and is reduced by:

- 10 points per breach
- 5 points if password data is exposed
- 8 points if phone data is exposed

The score is clamped to a minimum of 0.

## Validation commands

- `npm run lint`
- `npm run typecheck`
- `npm run audit`

## Deployment

This project is ready for Vercel deployment.

1. Import the repository into Vercel.
2. Add the environment variables from `.env.example`.
3. Set `NEXT_PUBLIC_SITE_URL` to the production domain.
4. Deploy.

## Future roadmap placeholders

- Google account exposure scan
- Social media footprint scan
- Data broker presence detection
- Saved reports and user login system
- Real shareable report links
