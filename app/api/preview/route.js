import { ImageResponse } from "next/og";
import { getCountdown } from "../../countdown-data";

export function GET(request) {
  const params = Object.fromEntries(new URL(request.url).searchParams);
  const { name, date } = getCountdown(params);
  const imageName = name.normalize("NFKD").replace(/[^\x20-\x7e]/g, "").trim() || "Your next ski trip";

  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px 75px", background: "#102b2a", color: "#f6f3e8" }}>
      <div style={{ display: "flex", color: "#c5e777", fontSize: 24, fontWeight: 700, letterSpacing: 4 }}>WHEN GO SKI?</div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ color: "#c5e777", fontSize: 25, letterSpacing: 3 }}>THE COUNTDOWN IS ON</div>
        <div style={{ fontSize: imageName.length > 35 ? 58 : 78, fontWeight: 700, lineHeight: 1.1, marginTop: 24 }}>{date ? imageName : "Your next ski trip"}</div>
        <div style={{ fontSize: 30, color: "#c6d5ca", marginTop: 30 }}>{date ? `${date} - MIDNIGHT UTC` : "Make a countdown for your next adventure."}</div>
      </div>
      <div style={{ color: "#c6d5ca", fontSize: 20, letterSpacing: 3 }}>THE MOUNTAINS ARE CALLING</div>
    </div>,
    { width: 1200, height: 630 },
  );
}
