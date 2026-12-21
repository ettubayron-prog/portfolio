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
- The demo video stays hidden while empty.
- Every project card: Problem, What I built, The hard part (collapsed stories), Result. A story that names a test needs that test to exist in the source repo.
- `npm run check` builds and fails on placeholders, missing files or phone-like numbers.
- Headless Chrome cannot go narrower than about 500px. Check phone widths in an emulated viewport.
- Ask before pushing or deploying to production.
