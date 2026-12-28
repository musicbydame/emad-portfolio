# emad.musicbydame.com

Emad Ahang's portfolio. Next.js 16, Tailwind CSS v4, TypeScript.

```sh
npm install
npm run dev
npm run build && npm run lint
```

- Projects, copy and links: `src/content/projects.ts`. Name, email and site links: `src/content/site.ts`.
- Screenshots: `public/media/<project>/`. They are imported, so a missing file fails the build.
- Dame Terminal screenshots are blurred in the files themselves. Blur any replacement before committing it.
- `public/og.jpg` is a 1200x630 screenshot of the home page. Retake it when the hero changes.

Deploy: import into Vercel or Netlify with default settings, add the domain `emad.musicbydame.com`, then create the DNS record they show.
