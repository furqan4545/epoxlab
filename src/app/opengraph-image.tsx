import { ImageResponse } from "next/og";
import { COMPANY } from "@/lib/company";

export const alt = `${COMPANY.name} — ${COMPANY.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const INK = "#0c0c10";
const PAPER = "#faf8f4";
const RESIN = "#f0a93c";
const MIST = "#7c7c8a";

/** The mark. Satori renders inline SVG paths, so this is the real geometry. */
function Mark({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      <path fill={PAPER} fillRule="evenodd" d="M24 6 H44 A18 18 0 0 1 62 24 V44 A18 18 0 0 1 44 62 H24 A18 18 0 0 1 6 44 V24 A18 18 0 0 1 24 6 Z M56 38 H76 A18 18 0 0 1 94 56 V76 A18 18 0 0 1 76 94 H56 A18 18 0 0 1 38 76 V56 A18 18 0 0 1 56 38 Z" />
    </svg>
  );
}

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: INK,
          padding: 68,
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <Mark size={74} />
          <div style={{ fontSize: 42, color: PAPER, fontWeight: 600, letterSpacing: -1.4 }}>
            Epoxlab
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 68,
              color: PAPER,
              lineHeight: 1.08,
              letterSpacing: -2.2,
            }}
          >
            <div style={{ display: "flex" }}>The first one is craft.</div>
            <div style={{ display: "flex" }}>The next hundred</div>
            <div style={{ display: "flex", color: RESIN }}>should be software.</div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div style={{ display: "flex", fontSize: 24, color: MIST, maxWidth: 820, lineHeight: 1.4 }}>
            {COMPANY.mission}
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: 21,
              color: MIST,
              borderTop: `1px solid #1f1f28`,
              paddingTop: 20,
            }}
          >
            <span>{COMPANY.legalName}</span>
            <span>{COMPANY.domain}</span>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
