"use client";

import { useCallback, useRef, useState } from "react";

export type Shot = { src: string; fallback: string; alt: string; width: number; height: number };

type Props = { shots: Shot[]; caption: string; fallbackCaption: string };

export default function Shots({ shots, caption, fallbackCaption }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(shots[0]);
  const [failed, setFailed] = useState<string[]>([]);
  const source = (s: Shot) => (failed.includes(s.src) ? s.fallback : s.src);
  const fail = useCallback((src: string) => setFailed((f) => (f.includes(src) ? f : [...f, src])), []);
  // An image can fail before React attaches onError, so check once on mount too.
  const check = useCallback(
    (img: HTMLImageElement | null) => {
      const src = img?.getAttribute("src");
      if (img && src && img.complete && !img.naturalWidth) fail(src);
    },
    [fail],
  );

  return (
    <>
      <ul className={`mt-4 grid gap-2 sm:gap-4 ${shots.length === 2 ? "grid-cols-2" : "grid-cols-3"}`}>
        {shots.map((s) => (
          <li key={s.src}>
            <button
              type="button"
              aria-label={`Open full size: ${s.alt}`}
              onClick={() => {
                setOpen(s);
                dialog.current?.showModal();
              }}
              className="block w-full cursor-zoom-in"
            >
              <img ref={check} src={source(s)} onError={() => fail(s.src)} alt={s.alt} width={s.width} height={s.height} loading="lazy" className="h-auto w-full rounded-md border border-navy/10" />
            </button>
          </li>
        ))}
      </ul>
      <p className="mt-1 text-xs text-navy/80">{failed.length ? fallbackCaption : caption}</p>
      {/* <dialog> closes on Escape by itself; a tap anywhere closes it too */}
      <dialog
        ref={dialog}
        onClick={() => dialog.current?.close()}
        className="m-auto max-h-[96vh] max-w-[96vw] bg-transparent p-0 backdrop:bg-black/80"
      >
        <img src={source(open)} alt={open.alt} className="max-h-[96vh] max-w-[96vw] rounded-md object-contain" />
      </dialog>
    </>
  );
}
