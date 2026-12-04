# HaydenOS

HaydenOS is Hayden's personal portfolio presented as an interactive desktop. Phase 1 includes the desktop, mobile home screen, application registry, window manager, and Welcome app.

## Local development

Use Node.js 22.12 or later and npm.

```sh
npm ci
npm run dev
```

Open the URL Vite prints. For a production build and local production preview, run:

```sh
npm run build
npm run preview
```

The build writes static files to `dist/`. Vite uses relative asset paths for GitHub Pages compatibility.

## Checks

```sh
npm run typecheck
npm run lint
npm test
npm run build
```

See [PROJECT_PLAN.md](PROJECT_PLAN.md) for the architecture and phase boundaries.
