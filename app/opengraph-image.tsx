import { ImageResponse } from "next/og";
import { countdownConfig } from "./countdown-config";

export const alt = `${countdownConfig.title} — countdown`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const dynamic = "force-dynamic";

const countdownUnits = [
  { key: "days", label: "DAYS" },
  { key: "hours", label: "HOURS" },
  { key: "minutes", label: "MINUTES" },
  { key: "seconds", label: "SECONDS" },
] as const;

export default function OpenGraphImage() {
  const difference = Math.max(
    0,
    new Date(countdownConfig.targetDate).getTime() - Date.now(),
  );
  const timeLeft = {
    days: Math.floor(difference / 86_400_000),
    hours: Math.floor((difference / 3_600_000) % 24),
    minutes: Math.floor((difference / 60_000) % 60),
    seconds: Math.floor((difference / 1_000) % 60),
  };
  const date = new Intl.DateTimeFormat("en-NZ", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Pacific/Auckland",
  }).format(new Date(countdownConfig.targetDate));

  return new ImageResponse(
    (
      <div
        style={{
          alignItems: "stretch",
          background: "#07100f",
          color: "#f3f5eb",
          display: "flex",
          flexDirection: "column",
          height: "100%",
          justifyContent: "space-between",
          padding: "64px 72px",
          position: "relative",
          width: "100%",
        }}
      >
        <div
          style={{
            background: "#275d49",
            borderRadius: 999,
            display: "flex",
            filter: "blur(80px)",
            height: 380,
            opacity: 0.42,
            position: "absolute",
            right: -100,
            top: -160,
            width: 520,
          }}
        />

        <div style={{ alignItems: "center", display: "flex", gap: 16 }}>
          <div
            style={{
              display: "flex",
              height: 30,
              position: "relative",
              width: 38,
            }}
          >
            <div
              style={{
                background: "#c9ff58",
                display: "flex",
                height: 30,
                left: 10,
                position: "absolute",
                transform: "rotate(31deg)",
                width: 4,
              }}
            />
            <div
              style={{
                background: "#c9ff58",
                display: "flex",
                height: 30,
                position: "absolute",
                right: 10,
                transform: "rotate(-31deg)",
                width: 4,
              }}
            />
          </div>
          <div style={{ display: "flex", fontSize: 20, fontWeight: 700, letterSpacing: 5 }}>
            WHEN GO SKI?
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", width: "100%" }}>
          <div
            style={{
              color: "#c9ff58",
              display: "flex",
              fontSize: 18,
              fontWeight: 700,
              letterSpacing: 5,
              marginBottom: 12,
              textTransform: "uppercase",
            }}
          >
            {countdownConfig.eyebrow}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 66,
              fontWeight: 700,
              letterSpacing: -4,
              marginBottom: 32,
            }}
          >
            {countdownConfig.title}
          </div>

          <div style={{ alignItems: "flex-start", display: "flex", width: "100%" }}>
            {countdownUnits.map((unit, index) => (
              <div
                key={unit.key}
                style={{ alignItems: "flex-start", display: "flex", flex: 1 }}
              >
                <div style={{ display: "flex", flexDirection: "column" }}>
                  <div
                    style={{
                      display: "flex",
                      fontSize: 82,
                      fontWeight: 700,
                      letterSpacing: -5,
                      lineHeight: 0.85,
                    }}
                  >
                    {String(timeLeft[unit.key]).padStart(2, "0")}
                  </div>
                  <div
                    style={{
                      color: "#8e9d96",
                      display: "flex",
                      fontSize: 14,
                      fontWeight: 700,
                      letterSpacing: 3,
                      marginTop: 16,
                    }}
                  >
                    {unit.label}
                  </div>
                </div>
                {index < countdownUnits.length - 1 && (
                  <div
                    style={{
                      color: "#c9ff58",
                      display: "flex",
                      fontSize: 58,
                      lineHeight: 0.9,
                      marginLeft: "auto",
                      marginRight: 32,
                      opacity: 0.7,
                    }}
                  >
                    :
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div style={{ alignItems: "center", color: "#a4b1ab", display: "flex", fontSize: 26, gap: 14 }}>
          <div
            style={{
              background: "#c9ff58",
              borderRadius: 10,
              display: "flex",
              height: 10,
              width: 10,
            }}
          />
          {date}
        </div>
      </div>
    ),
    size,
  );
}
