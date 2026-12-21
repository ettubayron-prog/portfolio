import { site } from "@/lib/site";

const link = "inline-flex min-h-11 items-center font-medium text-navy underline underline-offset-4";

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-3xl border-t border-navy/10 px-5 py-10 sm:py-14">
      <h2 className="font-serif text-3xl font-semibold text-navy">Contact</h2>
      <p className="mt-3 font-serif text-2xl leading-snug text-navy sm:text-3xl">{site.closing}</p>
      <p className="mt-2">Open to summer 2027 internships in finance and tech.</p>
      <a href={`mailto:${site.email}`} className="mt-4 inline-flex min-h-11 items-center rounded-md bg-navy px-5 font-medium text-white">Email me</a>
      <ul className="mt-4 flex flex-col">
        <li><a href={`mailto:${site.email}`} className={link}>{site.email}</a></li>
        <li><a href={site.linkedin} className={link}>LinkedIn</a></li>
        <li><a href={site.resume} className={link}>Resume (PDF)</a></li>
      </ul>
    </section>
  );
}
