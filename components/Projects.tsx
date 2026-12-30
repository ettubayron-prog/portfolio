import { projects } from "@/lib/projects";
import Link from "next/link";
import DemoVideo from "./DemoVideo";
import Phone from "./Phone";

export default function Projects() {
  return (
    <div id="projects">
      {projects.map((p, i) => (
        <article key={p.name}>
          <div className={`scene ${p.scene}`}>
            <div className="wrap text-center">
              <h2 className="text-2xl font-semibold tracking-tight">{p.name}</h2>
              <p className={`big mx-auto mt-4 ${p.was ? "" : "max-w-[17ch]"}`}>
                {p.was && (
                  <span className="block text-quiet">
                    <span className="sr-only">Normally </span>
                    <s className="decoration-[0.06em]">{p.was}</s>{" "}
                  </span>
                )}
                {p.headline}
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                {p.links.map((l, n) => (
                  <a key={l.href} href={l.href} className={`pill ${n ? "border border-current" : i ? "bg-ink text-white" : "bg-white text-ink"}`}>{l.label}</a>
                ))}
              </div>
            </div>
            <div className="phones -mb-28 sm:-mb-40">
              <Phone shot={p.shots[0]} className={p.video ? "side mt-28" : ""} />
              {p.video && (
                <div className="phone rise">
                  <DemoVideo src={p.video} poster={p.poster} title={`${p.name} demo video`} />
                </div>
              )}
              <Phone shot={p.shots[1]} className={`side mt-28 ${p.video ? "" : "bg-white pt-5 [&_img]:rounded-none"}`} />
            </div>
          </div>
          <div className="wrap py-16 sm:py-24">
            <p className="mx-auto max-w-[52ch] text-center text-xl leading-relaxed text-pretty">{p.built}</p>
            <p className="mt-4 text-center text-sm text-balance text-black/65">{p.tools}</p>
            <Link href={`/work/${p.slug}`} className="pill mx-auto mt-8 flex w-fit border border-current">
              The story behind it<span className="sr-only">: {p.name}</span>
            </Link>
          </div>
        </article>
      ))}
      <p className="wrap pb-16 text-center text-lg text-balance sm:pb-24">I build with Claude Code. I decide what to build, review the changes and test every screen.</p>
    </div>
  );
}
