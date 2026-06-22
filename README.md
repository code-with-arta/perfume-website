# ÉLUNOR

Luxury perfume house site. Next.js 16 (App Router, TypeScript), Tailwind v4, shadcn/ui (base-nova), Motion, GSAP ScrollTrigger. Dark theme is locked; one accent (champagne gold). Editorial-noir type: Cormorant Garamond display + Jost grotesque.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm run start
```

## The hero film (scroll-scrub)

The hero is a ~6s film that scrubs as you scroll (GSAP ScrollTrigger pins the section and drives `video.currentTime` through a smoothed proxy). The header is **not** in the hero: it renders after it and sticks once scrolled past.

### Swap in the real film (one step)

Replace this one file:

```
public/media/hero/elunor-hero.mp4
```

(or repoint `HERO_VIDEO` in [`src/lib/media.ts`](src/lib/media.ts)). Also drop a first-frame `poster.jpg` beside it. Nothing else changes.

A license-clean, on-brand placeholder clip is bundled (generated with ffmpeg) so the scrub works immediately.

### Best export settings (keeps the scrub smooth)

The thing that makes or breaks scrub smoothness is **keyframe density** — seeking lands on I-frames, so frequent keyframes = smooth scrub.

- MP4 / H.264 High, `yuv420p`, `+faststart`, audio stripped
- 1920x1080, 24-30fps, CRF ~21
- Keyframes: balanced `-g 5`, or `-g 1` (every frame) for instant seeking at a larger file
- Keep it short (~6s) and ideally under ~12 MB

```bash
# Balanced (recommended)
ffmpeg -i input.mov -an -vf "scale=1920:-2,fps=30" \
  -c:v libx264 -profile:v high -pix_fmt yuv420p \
  -g 5 -keyint_min 5 -crf 21 -movflags +faststart \
  public/media/hero/elunor-hero.mp4

# Max-smooth (all keyframes, larger file)
ffmpeg -i input.mov -an -vf "scale=1920:-2,fps=30" \
  -c:v libx264 -profile:v high -pix_fmt yuv420p \
  -g 1 -keyint_min 1 -crf 23 -movflags +faststart \
  public/media/hero/elunor-hero.mp4

# Poster (first frame)
ffmpeg -i public/media/hero/elunor-hero.mp4 -frames:v 1 -q:v 3 public/media/hero/poster.jpg
```

## Real images still needed

Section imagery uses grayscale `picsum.photos` placeholders. Replace with brand assets:
hero film + poster, 6 bottle shots (per perfume `seed`), 1 brand-story image, 1 campaign image, 7 ingredient macros. See `img()` calls and `src/lib/media.ts`.

## Source of truth

Brand and product copy come from [`business.md`](business.md) via `src/lib/perfumes.ts` and `src/lib/content.ts`.

## Notes

- Dark mode is intentionally the only theme (brand mandate). Reduced-motion collapses the scrub/parallax to static.
- Cart is a stub (zustand + drawer); checkout is not connected.
