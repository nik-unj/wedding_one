/** Sibling WebP for a local JPEG, generated alongside the originals in /public/images. */
export const toWebp = (src: string) => src.replace(/\.jpe?g(?=($|\?))/i, '.webp');
