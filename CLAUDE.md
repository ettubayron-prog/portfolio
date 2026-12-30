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
- Copy lives in lib/site.ts and in the section components. Project data is in lib/projects.ts.
- The look is black, white and gray with one typeface (Geist). Color comes only from the app screens.
- The hero portrait face is never edited.
- The scholarship is in Honors only. Stats are "2 apps built." then "3.81 GPA at BMCC."
- The testimonial stays hidden until it is a real quote used with the person's permission.
- A phone-only email bar appears after the hero buttons scroll away and hides at Contact.
- Money Coach screenshots load from money-coach-app/docs (sample data only), which its Media workflow regenerates. The copies in public/shots are fallbacks. The demo video loads from public/money-coach-demo.mp4, made by scripts/media.mts in money-coach-app. Already Yours screenshots load from already-yours/public/press.
- The video is hidden if demoVideo is empty.
- Each project page shows "Active project, updated [date]" from the last commit of its public repo (lib/lastCommit.ts). The date is read at build time, so it moves only on a redeploy.
- Every project page (/work/[slug]): problem, hardest decision, what went wrong, what I would do next, how I worked with Claude Code. Reasons come from the owner, never invented. A story that names a test needs that test to exist in the source repo.
- Link preview image is app/og.png/route.tsx, not opengraph-image: a static export writes that one without an extension.
- `npm run check` builds and fails on placeholders, missing files or phone-like numbers.
- Headless Chrome cannot go narrower than about 500px. Check phone widths in an emulated viewport.
- Lighthouse on a local copy loses best-practices points for one console error: the Vercel Analytics script 404s off Vercel.
- LinkedIn answers 999 to scripts. Check that link in a real browser.
- Ask before pushing or deploying to production.
