"use client";

import { useCallback, useState } from "react";

export type Shot = { src: string; fallback: string; alt: string; width: number; height: number };

// Uses the copy in public/ if the screenshot from the project repo does not load.
export default function Phone({ shot, className = "" }: { shot: Shot; className?: string }) {
  const [failed, setFailed] = useState(false);
  // An image can fail before React attaches onError, so check once on mount too.
  const check = useCallback((img: HTMLImageElement | null) => {
    if (img?.complete && !img.naturalWidth) setFailed(true);
  }, []);
  return (
    <div className={`phone rise ${className}`}>
      <img ref={check} src={failed ? shot.fallback : shot.src} onError={() => setFailed(true)} alt={shot.alt} width={shot.width} height={shot.height} loading="lazy" />
    </div>
  );
}
