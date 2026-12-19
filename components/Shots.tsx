"use client";

import { useRef, useState } from "react";

export type Shot = { src: string; alt: string; width: number; height: number };

export default function Shots({ shots, caption }: { shots: Shot[]; caption?: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(shots[0]);

  return (
    <>
      <ul className="mt-4 grid grid-cols-3 gap-2 sm:gap-4">
        {shots.map((s) => (
          <li key={s.src}>
            <figure>
              <button
                type="button"
                aria-label={`Open full size: ${s.alt}`}
                onClick={() => {
                  setOpen(s);
                  dialog.current?.showModal();
                }}
                className="block w-full cursor-zoom-in"
              >
                <img src={s.src} alt={s.alt} width={s.width} height={s.height} loading="lazy" className="h-auto w-full rounded-md border border-navy/10" />
              </button>
              {caption && <figcaption className="mt-1 text-xs text-navy/80">{caption}</figcaption>}
            </figure>
          </li>
        ))}
      </ul>
      {/* <dialog> closes on Escape by itself; a tap anywhere closes it too */}
      <dialog
        ref={dialog}
        onClick={() => dialog.current?.close()}
        className="m-auto max-h-[96vh] max-w-[96vw] bg-transparent p-0 backdrop:bg-black/80"
      >
        <img src={open.src} alt={open.alt} className="max-h-[96vh] max-w-[96vw] rounded-md object-contain" />
      </dialog>
    </>
  );
}
