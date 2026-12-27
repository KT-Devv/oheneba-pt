import { cn } from '@/lib/utils';

/** Uses the smaller AVIF/WebP versions made by `npm run optimize-images` when the source is a .jpg. */
export function ProjectImage({ src, alt, className }: { src: string; alt: string; className?: string }) {
  const optimized = src.endsWith('.jpg');
  return (
    <picture>
      {optimized && <source srcSet={src.replace('.jpg', '.avif')} type="image/avif" />}
      {optimized && <source srcSet={src.replace('.jpg', '-800.webp')} type="image/webp" />}
      <img src={src} alt={alt} loading="lazy" className={cn('h-full w-full object-cover', className)} />
    </picture>
  );
}
