/**
 * Media sources.
 *
 * THE ONE-LINE SWAP:
 * Drop the real ~6s hero film at `public/media/hero/elunor-hero.mp4`
 * (replacing the bundled placeholder) and the scroll-scrub uses it.
 * Nothing else needs to change. Or repoint HERO_VIDEO below.
 *
 * Recommended export (smooth scrub): MP4 / H.264 High, yuv420p, 1920x1080,
 * 24-30fps, CRF ~21, dense keyframes (`-g 5` balanced, `-g 1` for max-smooth),
 * `+faststart`, audio stripped. See plan / README for the ffmpeg command.
 */
export const HERO_VIDEO = "/media/hero/elunor-hero.mp4";
export const HERO_POSTER = "/media/hero/poster.jpg";

/**
 * Real product photography, one per perfume, keyed by slug.
 * Files live in public/media/photos/<slug>.jpeg.
 */
export function productPhoto(slug: string) {
  return `/media/photos/${slug}.jpeg`;
}

/**
 * Editorial placeholder photography for sections without real assets yet
 * (brand story, ingredients, campaign, journal). Grayscale keeps the dark mood.
 * TODO: replace with brand assets.
 */
export function img(seed: string, w: number, h: number) {
  return `https://picsum.photos/seed/elunor-${seed}/${w}/${h}?grayscale`;
}
