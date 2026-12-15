import { Countdown } from "../countdown";
import { countdownConfig } from "../countdown-config";

export default function Kazakhstan() {
  return (
    <main>
      <div className="aurora auroraOne" />
      <div className="aurora auroraTwo" />

      <section className="countdownShell" aria-labelledby="countdown-title">
        <div className="brand" aria-label="When Go Ski">
          <span className="brandMark" aria-hidden="true">
            <span />
            <span />
          </span>
          <span>WHEN GO SKI?</span>
        </div>

        <div className="heroCopy">
          <p className="eyebrow">{countdownConfig.eyebrow}</p>
          <h1 id="countdown-title">{countdownConfig.title}</h1>
        </div>

        <Countdown
          targetDate={countdownConfig.targetDate}
          completedTitle={countdownConfig.completedTitle}
        />

        <p className="targetDate">
          <span className="targetDot" aria-hidden="true" />
          <time dateTime={countdownConfig.targetDate}>
            {new Intl.DateTimeFormat("en-NZ", {
              weekday: "long",
              day: "numeric",
              month: "long",
              year: "numeric",
              hour: "numeric",
              minute: "2-digit",
              timeZoneName: "short",
            }).format(new Date(countdownConfig.targetDate))}
          </time>
        </p>
      </section>

      <div className="grain" aria-hidden="true" />
    </main>
  );
}
