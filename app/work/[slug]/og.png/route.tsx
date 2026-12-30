import { ImageResponse } from "next/og";
import { projects } from "@/lib/projects";
import { site } from "@/lib/site";

export const dynamic = "force-static";
export const dynamicParams = false;
export const generateStaticParams = () => projects.map((p) => ({ slug: p.slug }));

export async function GET(_: Request, { params }: RouteContext<"/work/[slug]/og.png">) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug)!;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 72, background: "#000", color: "#fff" }}>
        <div style={{ display: "flex", fontSize: 120, letterSpacing: -6 }}>{p.name}</div>
        <div style={{ display: "flex", fontSize: 40, marginTop: 24, maxWidth: 940, color: "#b9bdc4" }}>{p.description}</div>
        <div style={{ display: "flex", fontSize: 30, marginTop: 56 }}>{site.name}</div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
