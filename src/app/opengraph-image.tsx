import { ImageResponse } from "next/og";

// Preview image shown when the link is shared (LinkedIn, WhatsApp, Slack, …).
export const alt = "Yassine El Mourabit: Ausbildung applicant learning application development";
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
          background: "#F1EDE6",
          color: "#14120F",
          padding: "72px 80px",
          borderTop: "10px solid #1F4A3F",
        }}
      >
        <div style={{ display: "flex", fontSize: 30, color: "#6A645B" }}>
          Yassine El Mourabit
        </div>

        <div style={{ display: "flex", flexDirection: "column", fontSize: 84, lineHeight: 1.06, fontWeight: 700 }}>
          <span>Ausbildung applicant</span>
          <span style={{ color: "#6A645B" }}>
            learning application&nbsp;<span style={{ color: "#1F4A3F" }}>development.</span>
          </span>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28, color: "#6A645B" }}>
          <span>Ausbildung · Fachinformatiker für Anwendungsentwicklung</span>
          <span>github.com/its-yassine</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
