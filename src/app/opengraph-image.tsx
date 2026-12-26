import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { BrandMark } from "@/components/icons";
import { site } from "@/content/site";

export const alt = `${site.name}: ${site.tagline}`;
export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const [geist, face] = await Promise.all([
    readFile(join(process.cwd(), "assets/fonts/Geist-SemiBold.ttf")),
    readFile(join(process.cwd(), "src/assets/pavel-smolin-face.jpg"), "base64"),
  ]);

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        color: "#ffffff",
        background: "#103238",
        fontFamily: "Geist",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 38 }}>
        <BrandMark size={52} />
        {site.name}
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          fontSize: 92,
          letterSpacing: -4,
          lineHeight: 1.08,
        }}
      >
        {site.taglineLines.map(({ text, highlight }) => (
          <div key={text}>{`${text} ${highlight}`}</div>
        ))}
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 20,
          fontSize: 30,
          color: "#b7c9cb",
        }}
      >
        <img
          src={`data:image/jpeg;base64,${face}`}
          alt=""
          width={64}
          height={64}
          style={{ borderRadius: 32 }}
        />
        {site.owner.name}, software engineer
      </div>
    </div>,
    { ...size, fonts: [{ name: "Geist", data: geist, weight: 600 }] },
  );
}
