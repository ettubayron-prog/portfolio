import { site } from "@/lib/site";

// Hidden until a real quote, name and role are set in lib/site.ts.
export default function Testimonial() {
  const t = site.testimonial;
  if (!t.quote || !t.name) return null;
  return (
    <section className="mx-auto max-w-3xl px-5 pb-10">
      <figure className="border-l-4 border-navy pl-5">
        <blockquote className="font-serif text-2xl leading-snug text-navy">&ldquo;{t.quote}&rdquo;</blockquote>
        <figcaption className="mt-3 text-sm text-navy/80">
          {t.name}
          {t.role && <span>, {t.role}</span>}
        </figcaption>
      </figure>
    </section>
  );
}
