# Wizen Web — wizen.app

Marketing site for [Wizen](https://wizen.app), an AI-powered mobile marketplace listing generator.

## Stack

- **Vite + React + TypeScript**
- **Tailwind CSS v4** (CSS-first configuration)
- **React Router v7**
- **Cloudflare Pages** (static deploy with SPA routing)

## Development

```bash
npm install
npm run dev
```

The site is available at `http://localhost:5173`.

## Build

```bash
npm run build
```

Output goes to `dist/`.

## Deploy to Cloudflare Pages

1. Connect the `wizenhq/wizen-web` repo in the [Cloudflare Pages dashboard](https://dash.cloudflare.com/).
2. Set the following build settings:
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
3. Add a custom domain: `wizen.app`

The `public/_redirects` file handles SPA client-side routing:

```
/* /index.html 200
```

## Project Structure

```
src/
├── components/
│   ├── Header.tsx       # Sticky nav with mobile menu
│   ├── Hero.tsx         # Headline, waitlist form, app store badges
│   ├── Features.tsx     # 4 feature cards
│   ├── HowItWorks.tsx   # 3-step process
│   ├── Footer.tsx       # Links to /privacy and /terms
│   └── WaitlistForm.tsx # Controlled form with success state
├── pages/
│   ├── Home.tsx
│   ├── Privacy.tsx      # Placeholder
│   └── Terms.tsx        # Placeholder
├── App.tsx              # React Router routes
├── main.tsx
└── index.css            # Tailwind + brand theme
```

## Waitlist Form

The form currently logs submissions to the console. To connect a backend, update `WaitlistForm.tsx` where the `TODO` comment is:

```tsx
// TODO: Replace with Supabase insert or third-party hook (e.g. ConvertKit, Loops)
console.log('Waitlist signup:', email)
```
