import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

// A route named og.png, not opengraph-image: the static export then writes a file with an
// extension, so it is served as an image.
export const dynamic = "force-static";

export async function GET() {
  // A PNG copy of public/portrait.webp: this renderer does not read WebP.
  const portrait = await readFile(join(process.cwd(), "app/og.png/portrait.png"), "base64");
  const [first, last] = site.name.split(" ");
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "#000", color: "#fff" }}>
        <div style={{ position: "absolute", right: -150, top: -65, width: 820, height: 760, display: "flex", background: "radial-gradient(circle at 50% 50%, #8b8f97 0%, #3a3c41 32%, #000 62%)" }} />
        <img alt="" src={`data:image/png;base64,${portrait}`} width={508} height={630} style={{ position: "absolute", right: 0, bottom: 0 }} />
        <div style={{ position: "absolute", right: 0, bottom: 0, width: 620, height: 260, display: "flex", background: "linear-gradient(to bottom, rgba(0,0,0,0), #000 85%)" }} />
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", paddingLeft: 72 }}>
          <div style={{ display: "flex", fontSize: 136, letterSpacing: -7, lineHeight: 0.95 }}>{first}</div>
          <div style={{ display: "flex", fontSize: 136, letterSpacing: -7, lineHeight: 0.95 }}>{last}</div>
          <div style={{ display: "flex", fontSize: 38, marginTop: 40 }}>{site.pitch}</div>
          <div style={{ display: "flex", fontSize: 28, marginTop: 14, color: "#b9bdc4" }}>Open to summer 2027 internships</div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
