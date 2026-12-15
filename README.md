# When go ski?

A shareable countdown to your next ski trip.

## Getting started

```sh
npm install
npm run dev
```

Open [localhost:3000](http://localhost:3000), enter a trip name and date, and share the resulting URL. Dates count down to midnight UTC. A past date displays a completed countdown.

Shared links include Open Graph and Twitter preview metadata and a generated preview image. The image uses a simplified ASCII version of the trip name; the page and preview text retain the original. On non-Vercel deployments, set `NEXT_PUBLIC_SITE_URL` to the public site origin (for example, `https://example.com`) so preview image URLs are absolute. Vercel deployments use `VERCEL_URL` automatically.

Use `npm run lint` to lint and `npm run build` to create a production build.
