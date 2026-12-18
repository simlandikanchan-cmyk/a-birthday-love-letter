# A Birthday Surprise

A cinematic, mobile-first birthday greeting built with React 18, Vite, Framer Motion, Lenis, and canvas-confetti.

## Run locally

```bash
npm install
npm run dev
```

Vite prints a local URL (usually `http://localhost:5173`). Create a production build with `npm run build`; preview it with `npm run preview`.

## Personalise the page

Edit [`src/data/content.js`](./src/data/content.js) to change her name, your signature, birthday, age, intro reveal image, photo order and captions, timeline moments, all 27 reasons, quotes, letter, and gift message. Set `birthday` as an ISO date/time with the India offset (for example `2026-12-19T00:00:00+05:30`); the countdown and displayed date both use it. The original photo imports point to `src/assets/photos/`; the newer memories are imported from `image/`. Replace an image file or update its import and the matching photo entry to use your own. The hero video is imported as `heroVideo` from `image/sundor.mp4`; the clogs clip is part of the timeline and imported from `image/clogs cute lagche.mp4`.

The birthday countdown targets midnight in India Standard Time (UTC+05:30). Add `?birthday=1` to the page URL to preview the birthday celebration state.

## Background music

The bundled background track is “Romantic” by Francisco Alvear from [Mixkit's romantic music collection](https://mixkit.co/free-stock-music/mood/romantic/), under the [Mixkit Stock Music Free License](https://mixkit.co/license/#musicFree). It starts after the visitor taps to open and loops; the floating sound button can pause or resume it. Replace `public/music.mp3` with another track you have permission to use.

## Share and deploy

Push the project to a Git provider, then import it into Vercel or Netlify. Both detect Vite automatically; use `npm run build` as the build command and `dist` as the publish/output directory. No environment variables are required. Once deployed, share the generated HTTPS URL. The Open Graph preview image is `public/og-cover.jpeg`; replace it with a suitable image if you want a different WhatsApp preview.
