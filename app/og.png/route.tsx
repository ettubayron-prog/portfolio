import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

// A route named og.png, not opengraph-image: the static export then writes a file with an
// extension, so it is served as an image.
export const dynamic = "force-static";

export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 90,
          background: "#FAF8F3",
          color: "#0B3A6E",
        }}
      >
        <div style={{ fontSize: 112 }}>{site.name}</div>
        <div style={{ fontSize: 46, marginTop: 24 }}>CIS student at BMCC (CUNY)</div>
        <div style={{ fontSize: 46, marginTop: 56, paddingTop: 40, borderTop: "4px solid #0B3A6E" }}>
          Building tools for money and school
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
