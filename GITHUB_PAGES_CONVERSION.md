# Converting this project to plain React + Vite for GitHub Pages

Do this **after** exporting the repo to GitHub (GitHub → Connect project, then
`git clone`). Don't apply these steps inside Lovable — removing TanStack Start
breaks the Lovable preview and publishing.

Your site is a **single page**, so React Router is not needed. (A React Router
variant is shown at the end if you want to add pages later.)

---

## 1. Delete these files

```
src/server.ts
src/start.ts
src/router.tsx
src/routeTree.gen.ts
src/routes/__root.tsx
src/routes/sitemap[.]xml.ts
src/routes/README.md
src/lib/error-page.ts
src/lib/error-capture.ts
src/lib/lovable-error-reporting.ts
AGENTS.md
.lovable/            (whole folder)
```

Also move the page component out of the routes folder:

```bash
git mv src/routes/index.tsx src/App.tsx
rmdir src/routes
```

---

## 2. `src/App.tsx`

Open the moved file and make three edits:

**a.** Delete the `createFileRoute` import (line 1).

**b.** Delete the whole `export const Route = createFileRoute("/")({ ... });`
block (the `head: () => ({ meta: [...] })` config). That metadata now lives in
`index.html` — see step 4.

**c.** At the bottom of the file, export the page component:

```tsx
export default Index;
```

Everything else (the `Index` component, `SKILLS`, `PROJECTS`, `TIMELINE`, the
asset imports, `@/components/Reveal`) works unchanged.

---

## 3. `src/main.tsx` (new file)

```tsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./styles.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
```

---

## 4. `index.html` (new file, at the repo root)

The `<head>` here replaces what `__root.tsx` used to inject.

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Anil Choppara — VFX Render Wrangler &amp; Pipeline Support</title>
    <meta
      name="description"
      content="Portfolio of Anil Choppara, Render Wrangler and Pipeline Support engineer with 5+ years at Digital Domain India supporting Hollywood VFX productions."
    />
    <meta property="og:title" content="Anil Choppara — VFX Render Wrangler & Pipeline Support" />
    <meta
      property="og:description"
      content="Render Wrangler, Production Support and Pipeline Support engineer with 5+ years at Digital Domain India."
    />
    <meta property="og:type" content="website" />
    <meta name="twitter:card" content="summary_large_image" />
    <link rel="icon" href="./favicon.ico" type="image/x-icon" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Orbitron:wght@500;700;900&family=Inter+Tight:wght@300;400;500;600&display=swap"
      rel="stylesheet"
    />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

---

## 5. `vite.config.ts` (replace entirely)

```ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: "/vfx-pipeline-showcase/",
  resolve: {
    alias: { "@": path.resolve(__dirname, "./src") },
  },
});
```

`@tailwindcss/vite` is required — `src/styles.css` uses Tailwind v4 (`@import
"tailwindcss"` + `@theme`), and without the plugin every style disappears.

---

## 6. `src/vite-env.d.ts` (new file)

```ts
/// <reference types="vite/client" />
```

This restores types for the `.jpg` imports in `App.tsx`.

---

## 7. `package.json`

Remove these dependencies:

```
@tanstack/react-router
@tanstack/react-start
@tanstack/router-plugin
@tanstack/react-query      (unused once __root.tsx is gone)
vite-tsconfig-paths
```

Remove these devDependencies:

```
@lovable.dev/vite-tanstack-config
nitro
```

Scripts — replace the `dev` script and keep the rest:

```json
"scripts": {
  "dev": "vite",
  "build": "vite build",
  "preview": "vite preview",
  "lint": "eslint .",
  "format": "prettier --write .",
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}
```

`homepage`, `gh-pages`, `predeploy` and `deploy` are already set correctly for
`https://chopparaanil.github.io/vfx-pipeline-showcase`.

Then:

```bash
rm -rf node_modules bun.lock package-lock.json
npm install
```

---

## 8. `tsconfig.json`

Change the `include` line so it no longer references removed config files:

```json
"include": ["src/**/*.ts", "src/**/*.tsx", "vite.config.ts"],
```

Leave `compilerOptions` as-is — the `@/*` path alias is already there.

---

## 9. `bunfig.toml`, `components.json`

- `bunfig.toml` — delete it if you're using npm.
- `components.json` — harmless, keep it (shadcn CLI config).

---

## 10. Deploy

```bash
npm run build      # verify dist/ builds clean
npm run deploy     # pushes dist/ to the gh-pages branch
```

Then in GitHub: **Settings → Pages → Source: Deploy from a branch →
`gh-pages` / `(root)`**. Live at
`https://chopparaanil.github.io/vfx-pipeline-showcase/`.

---

## Optional: adding React Router later

GitHub Pages has no SPA rewrite, so deep links 404 unless you use a hash
router or add a `404.html` fallback. Simplest:

```bash
npm install react-router-dom
```

```tsx
// src/main.tsx
import { HashRouter, Routes, Route } from "react-router-dom";
import App from "./App";
import About from "./pages/About";

createRoot(document.getElementById("root")!).render(
  <HashRouter>
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/about" element={<About />} />
    </Routes>
  </HashRouter>,
);
```

Use `HashRouter` (URLs like `/#/about`) or, for clean URLs, use
`BrowserRouter basename="/vfx-pipeline-showcase"` **and** copy `dist/index.html`
to `dist/404.html` after each build.

---

## Gotchas

- **Don't** copy `dist/` into the repo root — `gh-pages -d dist` handles it.
- Asset imports (`@/assets/*.jpg`) are rewritten by Vite with the `base`
  prefix automatically. Only hardcoded `/foo.png` strings need `./foo.png`.
- `src/assets/anil-portrait.jpg.asset.json` (if present) is a Lovable asset
  pointer — replace it with the real `.jpg` file before building.
- `public/robots.txt` still ships; update the `Sitemap:` line or drop it since
  the TanStack sitemap route is gone.
