# When Go Ski?

A full-screen countdown built with Next.js. It is responsive, installable, and
includes automatically generated Open Graph artwork for previews in WhatsApp,
iMessage, Slack, and other social apps.

## Set the date

Edit `targetDate` in `app/countdown-config.ts`. Use an ISO 8601 date with an
explicit UTC offset so the countdown points to the same instant for everyone:

```ts
targetDate: "2027-07-01T08:00:00+12:00"
```

The title and supporting copy are in the same file.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploy and link previews

Set `NEXT_PUBLIC_SITE_URL` to the final public origin (for example,
`https://countdown.example.com`) in the deployment environment. This ensures
the Open Graph image URL is absolute when chat apps fetch the page metadata.

```bash
npm run build
npm start
```
