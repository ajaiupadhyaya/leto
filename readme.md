# Leto

A dynamic, immersive portfolio and discovery platform — with animations, sounds, and a striking visual design for showcasing projects.

## Quick start

```bash
npm install
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173).

## Features

- **Intro screen** — Black screen with Leto logo, click to enter
- **Search** — Filter projects by title, tagline, or category
- **Category filters** — Pill-shaped tags with counts (Art, Personal, Tech, etc.)
- **Project cards** — Large blocks with background media, hover effects, and links
- **Animations** — Framer Motion for entrance, hover, and scroll
- **Sound system** — `useSound` hook ready for click/hover SFX (add `.mp3` files to `public/sounds/`)

## Customization

1. **Logo** — Replace `public/images/leto.svg` with your own Leto image
2. **Projects** — Edit `src/data/projects.ts` to add your real projects
3. **Categories** — Update categories and counts in `src/data/projects.ts`
4. **Sounds** — Add `click.mp3`, `hover.mp3` to `public/sounds/` and wire them in `App.tsx`

See [PLAN.md](./PLAN.md) for full architecture and roadmap.
