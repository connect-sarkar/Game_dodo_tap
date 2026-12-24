# Dodo Tap

A free one-tap climbing game for phone, tablet and desktop. No login and no database. Best scores stay in the player's browser. Visits are counted with Vercel Web Analytics; scores and duel links are never sent to it.

## Deploy on Vercel

1. In Vercel, choose **Add New > Project** and import this repository.
2. Leave every setting as it is (`vercel.json` holds them) and press **Deploy**.
3. If you add a custom domain, redeploy once so link previews use it. To force an address, set the `SITE_URL` environment variable.

## Turn on visitor counts

In the Vercel dashboard, open **Analytics**, select this project and press **Enable**. Then redeploy once.

## Files

- `public/index.html`: the whole game
- `public/og.png`: picture shown when the link is shared
- `public/fonts`: Chango and Baloo 2, SIL Open Font License
- `build.js`: copies `public` to `dist` and fills in the live address

## License

Copyright (c) 2026 SKARINFO. All rights reserved. See `LICENSE`.

## Run it locally

`npm run build`, then serve `dist` with any static server.
