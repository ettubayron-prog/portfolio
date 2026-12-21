"use client";

import { useEffect, useState } from "react";
import { site } from "@/lib/site";

// Phones only: once the hero buttons scroll away, keep one way to reach me in the thumb zone.
// Hidden again when the Contact section is on screen, so it never doubles the real button.
export default function StickyEmail() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("hero-actions");
    const contact = document.getElementById("contact");
    if (!hero || !contact) return;
    let heroGone = false;
    let atContact = false;
    const update = () => setShow(heroGone && !atContact);
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === hero) heroGone = !e.isIntersecting && e.boundingClientRect.top < 0;
        if (e.target === contact) atContact = e.isIntersecting;
      }
      update();
    });
    io.observe(hero);
    io.observe(contact);
    return () => io.disconnect();
  }, []);

  return (
    <div
      aria-hidden={!show}
      className={`fixed inset-x-0 bottom-0 z-10 border-t border-navy/10 bg-paper/95 px-5 py-3 backdrop-blur transition-transform duration-300 motion-reduce:transition-none sm:hidden ${show ? "translate-y-0" : "translate-y-full"}`}
    >
      <a
        href={`mailto:${site.email}`}
        tabIndex={show ? 0 : -1}
        className="flex min-h-11 w-full items-center justify-center rounded-md bg-navy font-medium text-white"
      >
        Email me about an internship
      </a>
    </div>
  );
}
