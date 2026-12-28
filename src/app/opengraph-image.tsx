import { ImageResponse } from "next/og";

// Preview image shown when the link is shared (LinkedIn, WhatsApp, Slack, …).
export const alt = "Yassine El Mourabit: aspiring software developer building practical solutions with Python";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0A0A0A",
          color: "#F5F5F5",
          padding: "72px 80px",
          borderTop: "10px solid #89AACC",
        }}
      >
        <div style={{ display: "flex", fontSize: 30, color: "#878787" }}>
          Yassine El Mourabit
        </div>

        <div style={{ display: "flex", flexDirection: "column", fontSize: 84, lineHeight: 1.06, fontWeight: 700 }}>
          <span>Aspiring software developer</span>
          <span style={{ color: "#878787" }}>
            building practical solutions with&nbsp;<span style={{ color: "#89AACC" }}>Python.</span>
          </span>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28, color: "#878787" }}>
          <span>Ausbildung · Fachinformatiker für Anwendungsentwicklung</span>
          <span>github.com/its-yassine</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
