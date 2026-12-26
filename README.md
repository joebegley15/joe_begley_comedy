# joebegs.com (Next.js)

Next.js 15 (App Router, TypeScript). No database, no environment variables.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Deploy

**Vercel (recommended):** push this folder to a GitHub repo, then vercel.com > Add New > Project > import the repo. Framework is detected as Next.js; accept the defaults. Add joebegs.com under Settings > Domains. Or from this folder: `npx vercel --prod`.

Any host that runs Next.js (Netlify, Cloudflare, Render, a Node server) also works.

## Where to edit things

| What | File |
| --- | --- |
| Upcoming shows (past shows hide themselves) | `data/shows.ts` |
| YouTube Shorts (short form) | `data/videos.ts` > `shorts` (titles and covers load from YouTube; section hides while empty) |
| YouTube long form videos | `data/videos.ts` > `longForm` (titles and thumbnails load from YouTube) |
| T1K and Shangrila links | `data/podcasts.ts` (a button only appears once its link is filled in) |
| Booking form and social links | `data/site.ts` |
| Bio text | `components/About.tsx` |
| Colors, fonts, spacing | `app/globals.css` (colors are the variables at the top) |
| Photos | `public/img/` |

The page re-renders hourly (`revalidate` in `app/page.tsx`), which is how past shows drop off and YouTube titles stay fresh without a redeploy.

## Before going live

- `data/podcasts.ts`: the T1K links are blank. Add the Apple, Spotify and YouTube URLs.
- `data/podcasts.ts`: confirm the Shangrila Apple link works. Its ID has more digits than a normal Apple Podcasts ID.
- `data/shows.ts`: Friday Jan 22 in Bozeman lists 7:00 PM and 9:00 PM. The Last Best Comedy page lists only 9:00 PM, so confirm the 7:00 show exists.
- The Booking and Email List buttons both point to the same Google Form.
- `data/site.ts` sets `SITE_URL` to https://joebegs.com for share previews. Change it if the domain differs.
