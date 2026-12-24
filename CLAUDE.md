@AGENTS.md

# Lessons for this site

## Content
- Every fact, number and skill must already be on the site or come from the owner. Ask if it is missing.
- Check claims against the source repo before publishing (perk count, stack lines, what a feature does).
- Writing: plain English, sentence-case headings, straight quotes, no em dashes, no buzzwords, no "not just X, but Y".
- The name is the first thing on the page: nothing above the Hero. Order: Hero, Projects, Experience, Education, Skills, About, Contact.
- No perk counts anywhere (owner: the number changes all the time).
- The resume source is resume/resume.html. Print it with headless Chrome to public/Bayron_Cruz_Resume.pdf and check it is one page. Keep ligatures off, or "Office" extracts as "Of ice".
- After editing Education, Experience or Honors, tell the owner what the resume still says differently.

## Code and checks
- Copy lives in lib/site.ts and in the section components. Project cards are data in components/Projects.tsx.
- The hero shows a cropped face photo (public/photo-face.webp) next to the name.
- Stats start with the scholarship.
- The testimonial stays hidden until it is a real quote used with the person's permission.
- A phone-only email bar appears after the hero buttons scroll away and hides at Contact.
- Money Coach screenshots and the demo video load from money-coach-app/docs (sample data only), which its Media workflow regenerates. The copies in public/ are fallbacks. Already Yours screenshots load from cuny-perks/public/press.
- The video is hidden if demoVideo is empty.
- Each card shows "Active project · updated [date]" from the last commit of its public repo (lib/lastCommit.ts). The date is read at build time, so it moves only on a redeploy.
- Every project card: Problem, What I built, The hard part (first story open, the rest collapsed), Result. A story that names a test needs that test to exist in the source repo.
- Link preview image is app/og.png/route.tsx, not opengraph-image: a static export writes that one without an extension.
- `npm run check` builds and fails on placeholders, missing files or phone-like numbers.
- Headless Chrome cannot go narrower than about 500px. Check phone widths in an emulated viewport.
- Lighthouse on a local copy loses best-practices points for one console error: the Vercel Analytics script 404s off Vercel.
- LinkedIn answers 999 to scripts. Check that link in a real browser.
- Ask before pushing or deploying to production.
