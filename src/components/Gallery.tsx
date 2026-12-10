import { memo, useCallback, useState } from 'react';
import { Expand } from 'lucide-react';
import { useInvitation } from '../context/InvitationContext';
import type { Invitation } from '../types';
import { Container, Section, SectionHeading } from './ui/Section';
import { RevealImage } from './ui/Reveal';
import { Lightbox } from './Lightbox';
import { cn } from '../lib/cn';

type Photo = Invitation['gallery'][number];

const Tile = memo(function Tile({
  photo,
  index,
  onOpen,
  featured,
}: {
  photo: Photo;
  index: number;
  onOpen: (i: number) => void;
  featured?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={() => onOpen(index)}
      aria-label={`Open photo: ${photo.caption ?? photo.alt}`}
      className="group block w-full text-left"
    >
      <span className={cn('relative block overflow-hidden', featured && 'aspect-[16/10] sm:aspect-[21/9]')} style={{ borderRadius: 'var(--r-card)' }}>
        <RevealImage
          asset={photo}
          sizes={featured ? '(min-width: 1280px) 80rem, 100vw' : '(min-width: 1024px) 26rem, 50vw'}
          className={featured ? 'h-full w-full' : 'w-full'}
          imgClassName="md:transition-transform md:duration-700 md:ease-out md:group-hover:scale-[1.03]"
          delay={(index % 3) * 0.08}
          from={index % 2 ? 'bottom' : 'center'}
        />
        <Expand size={16} strokeWidth={1.4} aria-hidden="true" className="absolute top-3 right-3 text-gold-light drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]" />
      </span>
      {photo.caption && (
        <span className="mt-2 block px-0.5 font-display text-[0.98rem] italic leading-snug text-fg-soft">{photo.caption}</span>
      )}
    </button>
  );
});

export function Gallery() {
  const { inv } = useInvitation();
  const [open, setOpen] = useState<number | null>(null);
  const onOpen = useCallback((i: number) => setOpen(i), []);
  const close = useCallback(() => setOpen(null), []);
  const [feature, ...rest] = inv.gallery;

  return (
    <Section id="gallery" tone="light" labelledBy="gallery-title">
      <Container className="max-w-7xl">
        <SectionHeading id="gallery-title" eyebrow="Moments" title="A Glimpse of Us" subtitle="A few frames from the days we’ve loved so far — and many more still to come." />

        {feature && (
          <div className="mb-3 sm:mb-5">
            <Tile photo={feature} index={0} onOpen={onOpen} featured />
          </div>
        )}

        {/* editorial masonry */}
        <div className="columns-2 gap-3 sm:gap-5 lg:columns-3">
          {rest.map((g, k) => (
            <div key={g.id} className={cn('mb-3 break-inside-avoid sm:mb-5', k % 4 === 1 && 'lg:mt-10')}>
              <Tile photo={g} index={k + 1} onOpen={onOpen} />
            </div>
          ))}
        </div>
      </Container>

      <Lightbox items={inv.gallery} index={open} onClose={close} onIndex={setOpen} />
    </Section>
  );
}
