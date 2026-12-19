import { site } from "@/lib/site";

export default function Header() {
  return (
    <header className="mx-auto flex max-w-3xl items-center justify-end px-5 py-4">
      <a href={site.resume} className="inline-flex min-h-11 items-center font-medium text-navy underline underline-offset-4">
        Resume
      </a>
    </header>
  );
}
