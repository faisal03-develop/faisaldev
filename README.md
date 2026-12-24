# Faisal Altaf portfolio

Next.js (static export), TypeScript and plain CSS. No other dependencies.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in out/
npm test           # tests for the ledger on the home page
npm run typecheck
```

## Change the content

- `src/content/site.ts`: contact links, services, experience, certificates
- `src/content/projects.ts`: every project. Add an entry to `projects` and its page, home page place and sitemap line appear. With `dots` it gets a full scene; without, a line under More work.
- `public/images/`: screenshots and photo. `public/og.png` is the picture shown when the link is shared.
- `public/dots/`: the pictures the dots form. Any image on a black background works, about 400 to 700 px wide.
- `src/app/globals.css`: colours are the variables at the top.

If the site moves to another address, change `url` in `site.ts`.

## Deploy

Vercel: import the repository and keep the defaults. Anywhere else: upload `out/`.
