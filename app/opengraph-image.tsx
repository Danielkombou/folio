import { ImageResponse } from "next/og";
import { site, siteUrl } from "@/lib/data";

export const alt = `${site.name} · ${site.jobTitle}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Pixel-block KD mark (same geometry as the navbar logo).
const KD_RECTS: [number, number, number, number][] = [
  [0, 0, 3, 20],
  [3, 8, 4, 4],
  [7, 5, 3, 3],
  [7, 12, 3, 3],
  [10, 0, 3, 5],
  [10, 15, 3, 5],
  [18, 0, 3, 20],
  [21, 0, 8, 3],
  [21, 17, 8, 3],
  [28, 3, 3, 3],
  [28, 14, 3, 3],
  [31, 6, 3, 8],
];

export default function OpengraphImage() {
  const host = new URL(siteUrl).host;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#111111",
          color: "#ededed",
          padding: "72px 80px",
        }}
      >
        <svg width="170" height="100" viewBox="0 0 34 20">
          {KD_RECTS.map(([x, y, w, h]) => (
            <rect key={`${x}-${y}`} x={x} y={y} width={w} height={h} fill="#ededed" />
          ))}
        </svg>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 88, fontWeight: 700, letterSpacing: -2, lineHeight: 1.05 }}>
            {site.name}
          </div>
          <div style={{ fontSize: 40, color: "#9a9a9a", marginTop: 16 }}>{site.jobTitle}</div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 28,
            color: "#9a9a9a",
            borderTop: "2px solid #2a2a2a",
            paddingTop: 28,
          }}
        >
          <span>{host}</span>
          <span>Yaoundé, Cameroon</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
