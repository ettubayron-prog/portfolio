# Portfolio site: short design

## Intent
One page that leaves recruiters and transfer readers with one impression: he sees a problem, builds the fix himself, and finishes it. Recruiters skim ~30 seconds and need proof of shipped work and reliability. Admissions readers read longer and want initiative and direction.

## Goals
- Hero, Projects and the Resume button visible on the first mobile screen.
- Fast, mobile-first, good Lighthouse score.
- Facts only: nothing invented about features, users or Bayron.

## Non-goals / anti-goals
- No stock photos, testimonials, skill bars, "passionate about", buzzwords, fake modesty.
- No phone number or home location anywhere.
- No mention of immigration or any program besides BMCC/CUNY.
- No separate Resume section, no "Coming soon" card (CUNY Perks gets added as a real card when live).

## Constraints
- Next.js static export, Tailwind, Vercel (target bayroncruz.vercel.app or closest), Vercel Analytics.
- Public repo `portfolio` under ettubayron-prog. Commits use 345601885+ettubayron-prog@users.noreply.github.com.
- Colors: navy #0B3A6E on off-white, clean sans-serif.
- Bayron adds `public/photo.jpg` and `public/Bayron_Cruz_Resume.pdf` BEFORE build. Do not build or deploy until both exist.

## Approaches
One sensible way: single static page with sections. Multi-page or a CMS adds weight and nothing the content needs. Stack was chosen by Bayron.

## Layout (top to bottom)
1. Header: name, Resume link.
2. Hero (text only): "CIS student at BMCC (CUNY). I build tools for money and school." Buttons: Resume (PDF), GitHub.
3. Projects: Money Coach card with 3 screenshots from github.com/ettubayron-prog/money-coach-app (docs/screenshots), each labeled "demo data"; 2-3 lines from the README (see where his money goes, catch savings like student discounts; single-user app); link to repo.
4. About (after Projects, with photo): 3-4 first-person sentences, confident and plain:
   > I taught myself English and have kept a {{APP}} streak of more than 900 days. My high school was called the Academy of Innovative Technology, but it never gave me a technology class, so I learned to build on my own. I built Money Coach because I wanted to see where my Target paycheck was going. I'm studying at BMCC and want to work where finance and technology meet.
5. Contact: et.tu.bayron@gmail.com, LinkedIn link (`LINKEDIN_URL` placeholder in one config constant), Resume link.

## Open items
- `{{APP}}`: Bayron must name the app. Do not guess.
- LINKEDIN_URL: Bayron pastes it into the one constant.
- Vercel login is Bayron's step (CLI not installed); creating the public repo and deploying need his OK at that moment.

## Left to the builder
Component structure, screenshot optimization (resize/WebP, lazy-load below fold), meta/OG tags, accessibility pass.
