# Portfolio Site Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** One static page for Bayron Cruz (hero, Money Coach project, About, Contact) deployed on Vercel.

**Architecture:** Next.js static export, one `app/page.tsx` made of small section components. All copy and links live in one `lib/site.ts` so placeholders are fixed in one place. A node script checks the exported HTML for forbidden or unfinished content.

**Tech Stack:** Next.js (check `node_modules/next/dist/docs/` for the current static export config before writing it), Tailwind, `@vercel/analytics`, Node test via `scripts/check.mjs`.

**Spec:** `docs/superpowers/specs/2026-12-18-portfolio-design.md`

## Global Constraints
- Colors: navy `#0B3A6E`, off-white background `#FAF8F3`; sans-serif system/next-font, mobile-first.
- Hero line verbatim: "CIS student at BMCC (CUNY). I build tools for money and school."
- No phone number, no home location, no immigration or program names except BMCC/CUNY.
- No stock photos, testimonials, skill bars, "passionate about", "Coming soon" card.
- Commits as `345601885+ettubayron-prog@users.noreply.github.com`; code comments, commits, README in English.
- Contact email: et.tu.bayron@gmail.com. `LINKEDIN_URL` is a placeholder in `lib/site.ts` only.
- GATE: do not start Task 2 until `public/photo.jpg` and `public/Bayron_Cruz_Resume.pdf` exist. Do not create the GitHub repo or deploy without Bayron's OK in chat.

## Review Focus
- Resume/photo file missing at build time: build must fail, not ship a broken link.
- `LINKEDIN_URL` or `{{APP}}` text still in the exported HTML: check script fails.
- Screenshot without "demo data" label or alt text.
- Phone-like pattern or home location string in `out/`.
- 320px-wide screen: hero buttons and cards do not overflow.

---

### Task 1: Scaffold and content constants
**Files:** Create project in `~/Projects/portfolio` (existing git repo), `lib/site.ts`, `scripts/check.mjs`
**Interfaces:** Produces `site` object: `{ name, tagline, email, github, repoUrl, linkedin, resume: "/Bayron_Cruz_Resume.pdf", photo: "/photo.jpg", about: string, appName: string }`.
- [ ] **Step 1:** Scaffold Next.js + Tailwind + TypeScript in place (keep `docs/`), set static export, `images.unoptimized: true`. Add `@vercel/analytics`.
- [ ] **Step 2:** Write `lib/site.ts` with the values above. `appName` is `"{{APP}}"` until Bayron names the app; About interpolates it.
- [ ] **Step 3:** Write `scripts/check.mjs`: after `npm run build`, fail if `out/` is missing `photo.jpg` or `Bayron_Cruz_Resume.pdf`, or `out/index.html` contains `LINKEDIN_URL`, `{{`, `Coming soon`, or matches `/\(?\d{3}\)?[-. ]\d{3}[-. ]\d{4}/`. Add `"check": "next build && node scripts/check.mjs"`.
- [ ] **Step 4:** Run `npm run check`. Expected: FAIL on the placeholders (proves the check works).
- [ ] **Step 5:** Commit `chore: scaffold Next.js static export and content constants`.

### Task 2: Hero, Projects, About, Contact
**Files:** Create `components/Header.tsx`, `Hero.tsx`, `Projects.tsx`, `About.tsx`, `Contact.tsx`; modify `app/page.tsx`, `app/layout.tsx` (title, description, OG tags, `<Analytics />`), `app/globals.css`.
**Interfaces:** Consumes `site` from Task 1.
- [ ] **Step 1:** Header (name + Resume link) and Hero (tagline, Resume and GitHub buttons, no photo). Navy buttons, 44px min tap target.
- [ ] **Step 2:** Projects: Money Coach card, 3 images (Task 3), each with caption "demo data", text taken from the money-coach-app README: see where his money goes and catch savings like student discounts; single-user app. Link "View repo". The card must start within the first mobile screen.
- [ ] **Step 3:** About after Projects: the four sentences from the spec, photo beside/below via `next/image`-free `<img width height loading="lazy">`.
- [ ] **Step 4:** Contact: email `mailto:`, LinkedIn link, Resume link.
- [ ] **Step 5:** Preview at 320px and 1280px; confirm no horizontal scroll. Commit `feat: add page sections`.

### Task 3: Screenshots
**Files:** Create `public/shots/home.webp`, `credit-goals.webp`, `import.webp`
- [ ] **Step 1:** Fetch `docs/screenshots/{home,credit-goals,import}.png` from `ettubayron-prog/money-coach-app` with `gh api`/raw URL (public repo).
- [ ] **Step 2:** Convert to WebP, max width 800px, with `sharp` (dev dependency, remove if unused after).
- [ ] **Step 3:** Set explicit width/height on each `<img>` to avoid layout shift. Commit `feat: add Money Coach screenshots`.

### Task 4: Verify
- [ ] **Step 1:** Fill `linkedin` and `appName` once Bayron gives them (or leave and report). Run `npm run check`. Expected: PASS when both are real; otherwise FAIL naming exactly what is missing.
- [ ] **Step 2:** Run Lighthouse (mobile) on `out/` served locally. Expected: Performance, Accessibility, Best Practices, SEO all ≥ 90. Fix what drags them down.
- [ ] **Step 3:** Commit `chore: verify build`.

### Task 5: Publish (needs Bayron's OK)
- [ ] **Step 1:** Ask OK, then `gh repo create ettubayron-prog/portfolio --public --source . --push`.
- [ ] **Step 2:** Bayron runs `vercel login`; then deploy, name `bayroncruz`, else closest free name. Production deploy needs his OK.
- [ ] **Step 3:** Enable Analytics in the Vercel project. Open the live URL, confirm hero, images, Resume PDF download.
- [ ] **Step 4:** Report what Bayron still adds: LinkedIn URL, app name, CUNY Perks card later.
