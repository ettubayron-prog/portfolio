import { site } from "@/lib/site";

export default function Hero() {
  const [first, last] = site.name.split(" ");
  return (
    <section className="studio hero">
      <div className="glow" aria-hidden />
      <h1 className="name">
        <span>{first} </span>
        <span>{last}</span>
      </h1>
      <img src={site.portrait} alt="" width={645} height={800} fetchPriority="high" className="portrait" />
      <div className="hero-foot">
        <div className="wrap flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="max-w-[18ch] text-3xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-5xl">{site.pitch}</p>
            <p className="mt-2 text-white/80">{site.seeking}</p>
          </div>
          <div id="hero-actions" className="grid grid-cols-2 gap-3 sm:flex">
            <a href={`mailto:${site.email}`} className="pill bg-white text-studio">Email me</a>
            <a href={site.resume} className="pill border border-white/60">Resume</a>
            <a href={site.github} className="pill border border-white/60">GitHub</a>
            <a href={site.linkedin} className="pill border border-white/60">LinkedIn</a>
          </div>
        </div>
      </div>
    </section>
  );
}
