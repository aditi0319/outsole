// Product photography is served by Unsplash's image CDN, which resizes on the fly.
// Data files store only the photo id; components ask for the size they render at.

const BASE = 'https://images.unsplash.com/photo-';
const WIDTHS = [400, 640, 960, 1280, 1800];

export function imageUrl(id, { w = 960, h, q = 70 } = {}) {
  const params = new URLSearchParams({ auto: 'format', fit: 'crop', w: String(w), q: String(q) });
  if (h) params.set('h', String(h));
  return `${BASE}${id}?${params}`;
}

/** srcSet across standard widths. Pass `ratio` (h/w) to crop consistently. */
export function imageSrcSet(id, { ratio, q } = {}) {
  return WIDTHS.map((w) => `${imageUrl(id, { w, h: ratio ? Math.round(w * ratio) : undefined, q })} ${w}w`).join(
    ', ',
  );
}
