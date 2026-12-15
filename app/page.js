import Link from "next/link";
import Countdown from "./countdown";
import { getCountdown } from "./countdown-data";

export async function generateMetadata({ searchParams }) {
  const { name, date } = getCountdown(await searchParams);
  const title = date ? `${name} countdown | When go ski?` : "When go ski?";
  const description = date
    ? `Counting down to ${name} on ${date}.`
    : "Make a countdown to your next ski trip and share it with your crew.";
  const origin = process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000");
  const image = new URL("/api/preview", origin);
  if (date) {
    image.searchParams.set("name", name);
    image.searchParams.set("date", date);
  }

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
      images: [{ url: image.toString(), width: 1200, height: 630, alt: title }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image.toString()] },
  };
}

export default async function Home({ searchParams }) {
  const { name, date } = getCountdown(await searchParams);

  return (
    <main className="shell">
      <header className="header">
        <Link className="logo" href="/" aria-label="When go ski home">
          <span className="logo-icon">✳</span> WHEN GO SKI<span className="logo-dot">?</span>
        </Link>
        <span className="header-note">THE MOUNTAINS ARE CALLING</span>
      </header>

      <section className="hero">
        <div className="eyebrow"><span /> YOUR NEXT ADVENTURE AWAITS</div>
        <h1>Good things<br />come to those <em>who ski.</em></h1>
        <p className="intro">The countdown to fresh tracks starts here. Pick a date, rally your crew, and let the mountain dreaming begin.</p>

        <div className="card">
          <div className="card-top">
            <div>
              <div className="label">COUNTING DOWN TO</div>
              <h2>{date ? name : "Your next ski trip"}</h2>
            </div>
            <span className="snowflake" aria-hidden="true">✳</span>
          </div>
          {date ? <Countdown date={date} /> : (
            <p className="empty">Set your trip date below to start the countdown.</p>
          )}
          {date && <p className="date-note">✦ &nbsp; {date} · MIDNIGHT UTC</p>}
        </div>

        <form className="trip-form" action="/" method="get">
          <div className="form-heading">
            <div>
              <div className="label">MAKE IT YOURS</div>
              <h2>Plan the good stuff.</h2>
            </div>
            <span className="form-aside">01 / THE DETAILS</span>
          </div>
          <div className="fields">
            <label>TRIP NAME
              <input name="name" defaultValue={date ? name : ""} maxLength={80} placeholder="e.g. Chasing powder" />
            </label>
            <label>TRIP DATE
              <input name="date" type="date" defaultValue={date || ""} min="1000-01-01" max="9999-12-31" required />
            </label>
            <button type="submit">START COUNTDOWN <span>↗</span></button>
          </div>
          <p className="form-note">Your date starts at midnight UTC. Share the resulting URL with your crew.</p>
        </form>
      </section>
      <footer><span>MADE FOR MOUNTAIN PEOPLE</span><span>SEE YOU OUT THERE ↗</span></footer>
    </main>
  );
}
