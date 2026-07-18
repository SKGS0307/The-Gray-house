// ---------------------------------------------------------------------------
// Image strategy
// ---------------------------------------------------------------------------
// We use royalty-free Unsplash photography as premium PLACEHOLDERS.
// Every image is referenced by its Unsplash photo id and served through the
// Unsplash CDN with on-the-fly resizing. To swap in the restaurant's real
// photography later, drop files into /public/images and replace the `ux(...)`
// calls in the data files with `/images/<file>.jpg`.
// ---------------------------------------------------------------------------

/** Build a resized Unsplash CDN url from a photo id. */
export function ux(id: string, w = 1200, q = 80): string {
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=${q}`;
}
