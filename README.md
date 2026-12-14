# Portfolio

Personal portfolio for Balakrishnan A — React 19, Vite, architectural slate/cobalt/amber light & dark themes, downloadable PDF résumé, and GitHub Pages deployment.

**Live site:** https://balakrishnan2k00.github.io/MyPortfolio/

> GitHub Pages uses your repo name in the URL (e.g., `MyPortfolio`). Because this is a Vite + React app, **never** set GitHub Pages Source to `main / (root)` — GitHub Pages must serve the built `dist/` folder via **GitHub Actions** (`.github/workflows/deploy.yml`) or the **`gh-pages`** branch (`npm run deploy`).

**Stack:** React 19, Vite 7, JavaScript. Fonts: `Bricolage Grotesque`, `Plus Jakarta Sans`, and `JetBrains Mono`. Icons: Lucide + `react-icons` (skills). Deploy: `gh-pages` (same pattern as [bento](https://github.com/balakrishnan2k00/bento)).

## What you need

- [Node.js](https://nodejs.org/) 20 or newer (`npm`)
- Git
- A GitHub account
- Optional: [GitHub CLI](https://cli.github.com/) (`gh`) for login from the terminal

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

Use the **moon/sun** button in the navbar to switch between light and dark themes (saved in `localStorage`).

## Features & Structure

| Section / Feature | Details | Where |
| --- | --- | --- |
| Profile, summary, competencies, skills, experience, projects, nav | All portfolio copy and structured data | `src/data.js` |
| Navbar & active section tracking | Sticky glass bar with `IntersectionObserver` highlight and mobile menu | `src/components/Navbar.jsx` |
| Animated orbital brand mark | Dual-orbit geometric core SVG mark | `src/components/BrandLogo.jsx` + `src/index.css` |
| Hero & PDF résumé download | Profile card, contact quick links, and Blob-fetched PDF download | `src/components/Hero.jsx` |
| Downloadable PDF résumé | Served as a static asset for reliable in-frame download | `public/assets/aistudio/Balakrishnan_Resume_c2ffc74e.pdf` |
| About & Core Competencies | Three-paragraph summary paired with landscape visual and proficiency bars | `src/components/About.jsx` |
| Skills stage | Overview icon grid and category tabs with icon deduplication | `src/components/Skills.jsx` + `src/skillIcons.jsx` |
| Projects & detail modal | Domain filter tabs and accessible project detail modal (`ESC` / backdrop close) | `src/components/Projects.jsx` |
| Contact & copy actions | Phone, email, GitHub, and Linktree with one-click clipboard copy feedback | `src/components/Contact.jsx` |
| Profile photos & background | Portrait (`bk.jpg`) and About/backdrop art (`bg.jpg`) | `public/images/` |
| Browser tab icon | Slate, cobalt, and amber code-bracket emblem | `public/favicon.svg` |
| Plain-text résumé reference | Text copy of current résumé (not loaded by the app) | `resume.txt` |

The original static HTML site is archived under `legacy/`.

### GitHub section on the site

The live site does **not** call the GitHub API in the browser. It reads a **snapshot** baked in at build time:

| File | Purpose |
| --- | --- |
| `githubdata.txt` | Human-friendly copy of the snapshot (edit or archive) |
| `src/githubdata.json` | **Imported by the app** — must match what you want on the site |

#### Refresh the snapshot

```bash
npm run refresh-github
```

This fetches public data for `balakrishnan2k00` (profile + 8 latest non-fork repos) and writes **both** `githubdata.txt` and `src/githubdata.json`. Check `fetchedAt` in the JSON.

#### Put the snapshot in Git

```bash
git add githubdata.txt src/githubdata.json
git commit -m "Refresh GitHub snapshot"
git push origin main
```

Then deploy (`npm run deploy`) so GitHub Pages serves the updated build.

---

## Deploy to GitHub

```bash
# Refresh GitHub section data before building
npm run refresh-github

git add -A
git status
git commit -m "Describe your change"
git push origin main
npm run deploy
```

- **`main`** = source code (what you edit).
- **`gh-pages`** = built `dist/` site published by `npm run deploy` (not hand-edited).

If configuring GitHub Pages for the first time: **Settings → Pages → Build and deployment → Source** → Branch **`gh-pages`**, Folder **`/` (root)**.

---

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Local Vite dev server at http://localhost:3000 (`0.0.0.0`) |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | ESLint |
| `npm run refresh-github` | Refresh `githubdata.txt` and `src/githubdata.json` from the GitHub API |
| `npm run deploy` | Build and publish `dist/` to branch `gh-pages` |

---

## Troubleshooting

| Issue | What to try |
| --- | --- |
| Deploy fails / no `gh-pages` | Ensure `origin` points at the right repo and you have push access. Run `npm run build` first to check for build errors. |
| Live site is old | Run `npm run deploy` again and hard-refresh the browser (`Ctrl+Shift+R`). |
| Tab icon unchanged | Browsers cache favicons; hard-refresh or open the site in a new profile. |
| GitHub section outdated | Run `npm run refresh-github`, commit `githubdata.txt` and `src/githubdata.json`, then run `npm run deploy`. |
| **404** on the site | URL must match repo name **exactly** (e.g. `/Portfolio/` not `/portfolio/`). Check `homepage` in `package.json`. |
| Wrong asset paths | `vite.config.js` uses `base: './'`. After changing `homepage`, run `npm run deploy` again. |

---

## Related

- [Bento start page](https://github.com/balakrishnan2k00/bento) — same `gh-pages` deploy flow
