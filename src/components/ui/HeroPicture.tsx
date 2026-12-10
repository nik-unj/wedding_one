import { useState } from 'react';
import { useInvitation } from '../../context/InvitationContext';
import { toWebp } from '../../lib/images';
import { cn } from '../../lib/cn';

interface Props {
  className?: string;
  position?: string;
  priority?: boolean;
}

/** Art-directed background: portrait crop on phones, wide crop on tablets and up. */
export function HeroPicture({ className, position = 'center 35%', priority }: Props) {
  const { inv } = useInvitation();
  const { imageTall, imageWide } = inv.hero;
  const [loaded, setLoaded] = useState(false);
  const wideJpg = imageWide.srcSm
    ? `${imageWide.srcSm} 640w, ${imageWide.src} ${imageWide.width}w`
    : imageWide.src;
  const wideWebp = imageWide.srcSm
    ? `${toWebp(imageWide.srcSm)} 640w, ${toWebp(imageWide.src)} ${imageWide.width}w`
    : toWebp(imageWide.src);

  return (
    <picture className="block h-full w-full">
      <source type="image/webp" media="(min-width: 768px)" srcSet={wideWebp} sizes="100vw" />
      <source media="(min-width: 768px)" srcSet={wideJpg} sizes="100vw" />
      <source type="image/webp" srcSet={toWebp(imageTall.src)} />
      <img
        src={imageTall.src}
        width={imageTall.width}
        height={imageTall.height}
        alt=""
        aria-hidden="true"
        decoding="async"
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        draggable={false}
        onLoad={() => setLoaded(true)}
        ref={(el) => {
          if (el?.complete && el.naturalWidth > 0) setLoaded(true);
        }}
        className={cn(
          'h-full w-full object-cover',
          priority ? 'opacity-100' : cn('transition-opacity duration-500', loaded ? 'opacity-100' : 'opacity-0'),
          className,
        )}
        style={{ objectPosition: position }}
      />
    </picture>
  );
}
