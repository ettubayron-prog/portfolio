import { site } from "@/lib/site";

// Hidden until a real quote, name and role are set in lib/site.ts.
export default function Testimonial() {
  const t = site.testimonial;
  if (!t.quote || !t.name) return null;
  return (
    <section className="wrap py-20 sm:py-32">
      <figure>
        <blockquote className="statement max-w-[24ch] text-navy">&ldquo;{t.quote}&rdquo;</blockquote>
        <figcaption className="mt-6 text-black/65">
          {t.name}
          {t.role && <span>, {t.role}</span>}
        </figcaption>
      </figure>
    </section>
  );
}
