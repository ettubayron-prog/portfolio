@AGENTS.md

# Lessons for this site

## Content
- Every fact, number and skill must already be on the site or come from the owner. Ask if it is missing.
- Check claims against the source repo before publishing (perk count, stack lines, what a feature does).
- Writing: plain English, sentence-case headings, straight quotes, no em dashes, no buzzwords, no "not just X, but Y".
- The resume PDF in public/ is a static file the owner replaces by hand. After editing Education, Experience or Honors, tell them what the PDF still says.

## Code and checks
- Copy lives in lib/site.ts and in the section components. Project cards are data in components/Projects.tsx.
- The demo video and each "How I built it" block stay hidden while empty.
- `npm run check` builds and fails on placeholders, missing files or phone-like numbers.
- Headless Chrome cannot go narrower than about 500px. Check phone widths in an emulated viewport.
- Ask before pushing or deploying to production.
