import credits from '../assets/photos/credits.json';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/photos/*.jpg', { eager: true });

export type Photo = { src: ImageMetadata; alt: string; photographer: string; photographerUrl: string; photoUrl: string; id: string };

export const photos: Photo[] = credits.images.map((c) => ({
  src: files[`../assets/photos/${c.file}`].default,
  alt: c.alt,
  photographer: c.photographer,
  photographerUrl: c.photographer_url,
  photoUrl: c.photo_url,
  id: c.id,
}));

export const byId = (id: string) => photos.find((p) => p.id === id)!;

/** Stable pick so each page keeps the same photo between builds. */
export function photoFor(key: string, pool: string[] = ['0AdxR8_HmMM', '35siGA88HT4', 'N5zxnKB762E', 'Gy-LJiDU3xw', 'KLd1BXxESYo', 'paYbzdQuQwY', 'HGGh8ytORf0']) {
  let h = 0;
  for (const ch of key) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return byId(pool[h % pool.length]);
}
