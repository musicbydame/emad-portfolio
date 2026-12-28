# emad.musicbydame.com

Emad Ahang's portfolio. Next.js 16, Tailwind CSS v4, TypeScript.

```sh
npm install
npm run dev
npm run build && npm run lint
```

- Projects, copy and links: `src/content/projects.ts`. Name, email and site links: `src/content/site.ts`.
- Screenshots: `public/media/<project>/`. They are imported, so a missing file fails the build.
- Put `mark.svg`, `preview.webp` and a 16:9 video in `public/media/<slug>/`. Set `video: true` for `intro.mp4`. Projects without an intro use `preview.mp4`. Selected work features projects with an intro plus DAME. All work lists every project.
- Dame Terminal screenshots and clip are blurred in the files themselves. Blur any replacement before committing it.
- `public/og.jpg` is a 1200x630 screenshot of the home page. Retake it when the hero changes.

Deploy: import into Vercel or Netlify with default settings, add the domain `emad.musicbydame.com`, then create the DNS record they show.
