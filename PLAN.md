# Leto — Dynamic Portfolio Website Plan

## Vision
A modern, immersive portfolio/discovery platform inspired by creative directories. Features dynamic content, animations, sounds, and a striking visual design for showcasing projects.

---

## Reference Features (from your screenshots)

### 1. Intro Experience
- **Black screen** with Leto image/logo
- **Click to enter** — immersive entry point
- *(From your readme)*

### 2. Main Discovery View
- **Search bar** — "Lavender search" style, prominent and styled
- **Category filters** — pill-shaped tags with counts (Art, Personal, Games, Tech, etc.)
- **Project entries** — vertical list of content blocks

### 3. Project Card Design
- **Title** — large, bold typography
- **Tagline** — smaller supporting text
- **Background media** — images, GIFs, or video for visual impact
- **Metadata** — number (views/likes/ID) + airplane emoji (external link)
- **Hover/interaction** — animations and sound feedback

### 4. Design Language
- Large, clean sans-serif typography
- White/light text on varied, often dark backgrounds
- Pastel-colored category pills
- Playful emoji accents (dice, lips, airplane)
- Horizontal stripes or grid layouts for project blocks

---

## Tech Stack

| Concern | Choice | Why |
|--------|--------|-----|
| **Build** | Vite | Fast HMR, modern ESM, great DX |
| **Framework** | React 18 + TypeScript | Component-based, type-safe, ecosystem |
| **Styling** | Tailwind CSS | Rapid iteration, custom design tokens |
| **Animations** | Framer Motion | Declarative, performant, scroll/hover/gesture |
| **Sound** | Howler.js | Cross-browser audio, sprites, easy API |
| **Content** | JSON/TS data → CMS later | Start simple, migrate to Sanity/Contentful when needed |

---

## Project Structure

```
leto/
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
├── tailwind.config.js
├── postcss.config.js
├── PLAN.md
├── readme.md
├── src/
│   ├── main.tsx
│   ├── App.tsx
│   ├── index.css
│   ├── data/
│   │   └── projects.ts          # Sample project data
│   ├── components/
│   │   ├── IntroScreen.tsx      # Black screen, Leto logo, click to enter
│   │   ├── SearchBar.tsx
│   │   ├── CategoryFilters.tsx
│   │   ├── ProjectCard.tsx      # Single project block
│   │   ├── ProjectList.tsx      # Scrollable list of cards
│   │   └── layout/
│   │       └── Header.tsx       # Search, emoji icons, nav
│   ├── hooks/
│   │   ├── useSound.ts
│   │   └── useProjects.ts
│   ├── lib/
│   │   └── sound.ts
│   └── types/
│       └── index.ts
├── public/
│   ├── sounds/                  # Optional SFX
│   └── images/
│       └── leto.svg             # Placeholder for intro logo
└── assets/                      # Your existing assets
```

---

## Phases

### Phase 1 — Foundation (Initial Setup)
- [x] Vite + React + TypeScript
- [x] Tailwind CSS + custom design tokens
- [x] Project structure

### Phase 2 — Intro & Shell
- [ ] IntroScreen: black background, Leto image, click to enter
- [ ] Main layout shell (header, content area)
- [ ] Routing: intro → main (or single-page with state)

### Phase 3 — Content & Filters
- [ ] Project data model + sample data
- [ ] SearchBar (filter by text)
- [ ] CategoryFilters (pills with counts)
- [ ] ProjectCard component
- [ ] ProjectList with scroll/transition

### Phase 4 — Polish
- [ ] Entrance animations (stagger, fade)
- [ ] Hover effects, parallax hints
- [ ] Sound system: click SFX, optional ambient
- [ ] Responsive layout

### Phase 5 — Extensibility
- [ ] Easy content addition (JSON/TS)
- [ ] Optional: CMS integration, dark/light themes

---

## Content Model

```ts
interface Project {
  id: string;
  title: string;
  tagline: string;
  categories: string[];
  media: string;           // image URL, GIF, or video
  mediaType: 'image' | 'video' | 'gif';
  link?: string;           // external URL (airplane emoji)
  score?: number;          // e.g. 42, 98
}

interface Category {
  slug: string;
  label: string;
  count: number;
}
```

---

## Next Steps
1. Run `npm install` in project root
2. Add a `leto` logo/image to `public/images/` for the intro screen
3. Customize `src/data/projects.ts` with your real projects
4. Add sounds to `public/sounds/` (optional)
5. Run `npm run dev` and iterate
