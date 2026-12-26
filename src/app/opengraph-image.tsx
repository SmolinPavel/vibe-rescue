import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = `${site.name}: ${site.tagline.join(" ")}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const archivo = await readFile(
    join(process.cwd(), "assets/fonts/Archivo-ExtraBold.ttf"),
  );

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        color: "#0b1a3b",
        background: "#ff5f1f",
        fontFamily: "Archivo",
      }}
    >
      <div style={{ fontSize: 44 }}>{site.name}</div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          fontSize: 104,
          letterSpacing: -3,
          lineHeight: 1.05,
        }}
      >
        {site.tagline.map((line) => (
          <div key={line}>{line}</div>
        ))}
      </div>
    </div>,
    { ...size, fonts: [{ name: "Archivo", data: archivo, weight: 800 }] },
  );
}
