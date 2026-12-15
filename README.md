# JAGATI Foundation — Web Application

Official frontend redesign for **Joint Action For Growth And Transformative Initiatives (JAGATI) Foundation** (`https://www.jagatifoundation.org/`).

## Tech Stack
- React 19 + TypeScript + Vite
- Tailwind CSS v4
- Framer Motion
- React Router v7 + Lucide Icons

## Development
```bash
npm install
npm run dev
```

## Production Build & Lint
```bash
npm run build
npm run lint
```

## GitHub Pages Deployment
Pushes to `main` automatically build and deploy the static bundle via `.github/workflows/deploy.yml`.
If enabling GitHub Pages for the first time, go to **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.
