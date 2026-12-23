import { site } from "@/lib/site";

// Digits appear one after another; the whole value stays readable for screen readers and search.
function Digits({ value }: { value: string }) {
  if (value.replace(/\D/g, "").length < 3) return value;
  return (
    <>
      <span className="sr-only select-none">{value}</span>
      <span aria-hidden>
        {[...value].map((c, i) => (
          <span key={i} className="digit" style={{ animationDelay: `${i * 90}ms` }}>
            {c}
          </span>
        ))}
      </span>
    </>
  );
}

const btn = "inline-flex min-h-11 items-center justify-center rounded-md px-5 font-medium";

export default function Hero() {
  return (
    <section className="mx-auto max-w-3xl px-5 pb-8 pt-8">
      <div className="flex items-center gap-4 sm:gap-6">
        <img src={site.face} alt="" width={320} height={320} fetchPriority="high" className="h-16 w-16 shrink-0 rounded-full border-2 border-white object-cover shadow-md sm:h-28 sm:w-28" />
        <h1 className="font-serif text-[2.6rem] font-semibold leading-none text-navy sm:text-7xl">{site.name}</h1>
      </div>
      <p className="mt-4 text-lg text-navy/90 sm:text-xl">{site.tagline}</p>
      <p className="mt-2 text-base text-navy/80">{site.seeking}</p>
      <div id="hero-actions" className="mt-5 flex flex-wrap gap-3">
        <a href={`mailto:${site.email}`} className={`${btn} w-full bg-navy text-white sm:w-auto`}>Email me</a>
        <a href={site.resume} className={`${btn} border-2 border-navy text-navy`}>Resume (PDF)</a>
        <a href={site.github} className={`${btn} border-2 border-navy text-navy`}>GitHub</a>
      </div>
    <ul className="mt-8 grid gap-2 border-t border-navy/15 pt-6 sm:grid-cols-3 sm:gap-6">
        {site.stats.map((s) => (
          <li key={s.label} className="flex items-baseline gap-3 sm:block">
            <span className="block w-28 shrink-0 font-serif sm:w-auto text-3xl font-semibold text-navy">
              <Digits value={s.value} />
            </span>
            {"href" in s ? (
              <a href={s.href} className="text-sm text-navy/80 underline underline-offset-4">{s.label}</a>
            ) : (
              <span className="text-sm text-navy/80">{s.label}</span>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
