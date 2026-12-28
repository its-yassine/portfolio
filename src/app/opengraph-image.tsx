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
          color: "#F5F4F0",
          padding: "72px 80px",
          borderTop: "10px solid #FF5A36",
        }}
      >
        <div style={{ display: "flex", fontSize: 30, color: "#8C8A85" }}>
          Yassine El Mourabit
        </div>

        <div style={{ display: "flex", flexDirection: "column", fontSize: 84, lineHeight: 1.06, fontWeight: 700 }}>
          <span>Aspiring software developer</span>
          <span style={{ color: "#8C8A85" }}>
            building practical solutions with&nbsp;<span style={{ color: "#FF5A36" }}>Python.</span>
          </span>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28, color: "#8C8A85" }}>
          <span>Ausbildung · Fachinformatiker für Anwendungsentwicklung</span>
          <span>github.com/its-yassine</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
