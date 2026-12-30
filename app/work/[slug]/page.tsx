import type { Metadata } from "next";
import Link from "next/link";
import { lastCommit } from "@/lib/lastCommit";
import { projects } from "@/lib/projects";

export const dynamicParams = false;
export const generateStaticParams = () => projects.map((p) => ({ slug: p.slug }));

const find = async (params: PageProps<"/work/[slug]">["params"]) => {
  const { slug } = await params;
  return projects.find((p) => p.slug === slug)!;
};

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const p = await find(params);
  const title = `${p.name} | Bayron Cruz`;
  const url = `/work/${p.slug}`;
  return {
    title,
    description: p.description,
    openGraph: { title, description: p.description, type: "article", url, images: [{ url: `${url}/og.png`, width: 1200, height: 630, alt: `${p.name}. ${p.description}` }] },
    twitter: { card: "summary_large_image" },
  };
}

const h2 = "text-2xl font-semibold tracking-tight";

export default async function Work({ params }: PageProps<"/work/[slug]">) {
  const p = await find(params);
  const sections = [
    { heading: "The problem", body: p.problem },
    { heading: "The hardest decision", ...p.decision },
    { heading: "What went wrong, and how I found it", ...p.wrong },
    { heading: "What I would do next", body: p.next },
    { heading: "How I worked with Claude Code", body: "I build with Claude Code. I decide what to build, review the changes and test every screen. It makes mistakes, and I correct it all the time, most often on how things look. I have a set idea of how each screen should go, and it usually doesn't come out that way at first." },
  ];
  return (
    <main className="mx-auto w-full max-w-2xl px-5 py-10 sm:py-16">
      <Link href="/#projects" className="inline-flex min-h-11 items-center font-medium">← Bayron Cruz</Link>
      <h1 className="big mt-8">{p.name}</h1>
      <p className="mt-5 text-xl leading-relaxed text-pretty">{p.description}</p>
      <p className="mt-3 text-quiet">{p.result}</p>
      <div className="mt-6 flex flex-wrap gap-3">
        {p.links.map((l, n) => (
          <a key={l.href} href={l.href} className={`pill ${n ? "border border-current" : "bg-ink text-white"}`}>{l.label}</a>
        ))}
      </div>
      {sections.map((s) => (
        <section key={s.heading} className="mt-12 border-t border-black/15 pt-8">
          <h2 className={h2}>{s.heading}</h2>
          {"title" in s && <h3 className="mt-3 text-lg font-medium">{s.title}</h3>}
          <p className="mt-3 text-lg whitespace-pre-line">{s.body}</p>
        </section>
      ))}
      {p.more && (
        <section className="mt-12 border-t border-black/15 pt-8">
          <h2 className={h2}>More from the build</h2>
          {p.more.map((s) => (
            <details key={s.title} className="border-b border-black/15 py-1">
              <summary className="min-h-11 cursor-pointer content-center font-medium">{s.title}</summary>
              <p className="pb-4">{s.body}</p>
            </details>
          ))}
        </section>
      )}
      <footer className="mt-12 text-sm text-black/65">
        <p>Built with {p.stack}.</p>
        <p className="flex flex-wrap items-center gap-x-3">
          Active project, updated {await lastCommit(p.repo)}
          <a href={`${p.repo}/actions/workflows/ci.yml`} className="inline-flex min-h-11 items-center">
            <img src={`${p.repo}/actions/workflows/ci.yml/badge.svg`} alt={`${p.name} CI status`} height={20} className="h-5 w-auto" />
          </a>
        </p>
      </footer>
    </main>
  );
}
