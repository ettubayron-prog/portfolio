import { site } from "@/lib/site";

const link = "inline-flex min-h-11 items-center font-medium text-navy underline underline-offset-4";

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-3xl px-5 py-6 pb-12">
      <h2 className="text-xl font-bold text-navy">Contact</h2>
      <ul className="mt-2 flex flex-col">
        <li><a href={`mailto:${site.email}`} className={link}>{site.email}</a></li>
        <li><a href={site.linkedin} className={link}>LinkedIn</a></li>
        <li><a href={site.resume} className={link}>Resume (PDF)</a></li>
      </ul>
    </section>
  );
}
