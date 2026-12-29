import { ImageResponse } from "next/og";

export const alt = "I’m Aryan, a full-stack engineer.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const MARK = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="#f3f4f5"><g transform="translate(32 32) skewX(-14) translate(-32 -32)"><rect x="37" y="6" width="16" height="52" rx="4"/><rect x="11" y="43" width="15" height="15" rx="4"/><rect x="11" y="24.5" width="23" height="15" rx="4" fill="#86cdf3"/><rect x="20" y="6" width="14" height="15" rx="4"/></g></svg>`;

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#0d0f11", color: "#f3f4f5" }}>
        <div style={{ display: "flex", flexDirection: "column", position: "absolute", left: 72, top: 76, width: 1050, fontSize: 74, lineHeight: 1.08, letterSpacing: -3 }}>
          <div>I’m Aryan,</div>
          <div>a full-stack engineer.</div>
        </div>
        <img
          alt=""
          src={`data:image/svg+xml;base64,${Buffer.from(MARK).toString("base64")}`}
          width={210}
          height={210}
          style={{ position: "absolute", left: 60, top: 350 }}
        />
      </div>
    ),
    size,
  );
}
