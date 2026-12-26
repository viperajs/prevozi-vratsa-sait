import type { ImageMetadata } from 'astro';
import { getImage } from 'astro:assets';

/** По-малки WebP версии плюс оригинала, който не се компресира втори път. */
export async function srcset(src: ImageMetadata, widths: readonly number[]): Promise<string> {
  const smaller = await Promise.all(
    widths
      .filter((width) => width < src.width)
      .map(async (width) => `${(await getImage({ src, width, format: 'webp', quality: 80 })).src} ${width}w`),
  );
  return [...smaller, `${src.src} ${src.width}w`].join(', ');
}
