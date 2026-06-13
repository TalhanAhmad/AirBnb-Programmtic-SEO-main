/**
 * Optimized Image Component with Lazy Loading and WebP Support
 */

import Image from 'next/image';

export default function OptimizedImage({
  src,
  alt,
  width = 800,
  height = 600,
  priority = false,
  className = '',
  objectFit = 'cover',
}) {
  return (
    <div className={`relative aspect-video w-full ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        loading={priority ? 'eager' : 'lazy'}
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        className={`object-${objectFit}`}
        quality={85} // Balance between quality and size
      />
    </div>
  );
}
