import type { CSSProperties } from "react";
import { Countdown } from "./countdown";
import type { CountdownConfig } from "./countdown-types";

type CountdownPageProps = {
  config: CountdownConfig;
};

export function CountdownPage({ config }: CountdownPageProps) {
  const themeStyle = {
    "--deep": config.theme.background,
    "--background": config.theme.background,
    "--background-alt": config.theme.backgroundAlt,
    "--surface": config.theme.surface,
    "--ink": config.theme.text,
    "--muted": config.theme.muted,
    "--accent": config.theme.accent,
    "--glow": config.theme.glow,
  } as CSSProperties;

  return (
    <main style={themeStyle}>
      <div className="aurora auroraOne" />
      <div className="aurora auroraTwo" />

      <section className="countdownShell" aria-labelledby="countdown-title">
        <div className="brand" aria-label={config.brandTitle}>
          <span className="brandMark" aria-hidden="true">
            <span />
            <span />
          </span>
          <span>{config.brandTitle}</span>
        </div>

        <div className="heroCopy">
          <p className="eyebrow">{config.eyebrow}</p>
          <h1 id="countdown-title">{config.title}</h1>
        </div>

        <Countdown
          targetDate={config.targetDate}
          completedTitle={config.completedTitle}
        />

        <p className="targetDate">
          <span className="targetDot" aria-hidden="true" />
          <time dateTime={config.targetDate}>
            {new Intl.DateTimeFormat("en-NZ", {
              weekday: "long",
              day: "numeric",
              month: "long",
              year: "numeric",
              hour: "numeric",
              minute: "2-digit",
              timeZoneName: "short",
              timeZone: config.timeZone,
            }).format(new Date(config.targetDate))}
          </time>
        </p>
      </section>

      <div className="grain" aria-hidden="true" />
    </main>
  );
}
