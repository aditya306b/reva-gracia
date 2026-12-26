import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export const alt = "Reva Gracia: Win customers. Keep them. Grow with discipline.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OG() {
  const logo = await readFile(join(process.cwd(), "public/brand/logo-reversed.png"));
  const src = `data:image/png;base64,${logo.toString("base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", gap: 72, padding: 80, background: "#0e2244", color: "#f7f3ea" }}>
        <img src={src} width={330} height={252} alt="" />
        <div style={{ display: "flex", flexDirection: "column", gap: 28, borderLeft: "3px solid #c29a4b", paddingLeft: 56 }}>
          <div style={{ fontSize: 60, lineHeight: 1.1, maxWidth: 640 }}>Win customers. Keep them. Grow with discipline.</div>
          <div style={{ fontSize: 28, color: "#c3cbd8" }}>Advisory for founder-led and family businesses</div>
        </div>
      </div>
    ),
    size,
  );
}
