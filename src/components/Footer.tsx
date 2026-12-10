import { ArrowUp } from 'lucide-react';
import { m } from 'motion/react';
import { useInvitation } from '../context/InvitationContext';
import { longDate } from '../lib/dates';
import { HeroPicture } from './ui/HeroPicture';
import { Divider, Mandala } from './ui/Ornaments';
import { Particles } from './ui/Particles';
import { EASE, Reveal } from './ui/Reveal';
import { TextReveal } from './ui/TextReveal';

export function Footer() {
  const { inv, opened } = useInvitation();

  return (
    <footer
      id="footer"
      inert={!opened ? true : undefined}
      className="tone-darker grain relative isolate overflow-hidden bg-surface px-6 pb-[max(5rem,calc(env(safe-area-inset-bottom)+4.25rem))] pt-16 text-center text-fg sm:pt-20"
    >
      <div className="absolute inset-0 -z-20 opacity-35">
        <HeroPicture position="center 40%" />
      </div>
      <div className="absolute inset-0 -z-10 bg-linear-to-b from-deep-2 via-deep-2/75 to-deep-2" />
      <Mandala className="absolute left-1/2 top-1/2 -z-10 h-[70vmin] w-[70vmin] -translate-x-1/2 -translate-y-1/2 text-gold-light opacity-[0.08] md:h-[110vmin] md:w-[110vmin] md:animate-spin-slow" />
      <Particles desktopOnly count={16} className="-z-10" />

      <div className="mx-auto flex max-w-3xl flex-col items-center">
        <m.span
          className="hairline block w-full max-w-xs origin-center"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 2.2, ease: EASE }}
          aria-hidden="true"
        />

        <Reveal className="mt-8 sm:mt-10">
          <p className="font-deva text-base tracking-[0.24em] text-gold-light sm:text-lg" lang="hi">
            {inv.hero.blessing}
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-5">
          <p className="script text-[clamp(1.7rem,4.6vw,2.6rem)] leading-[1.6] text-gold-light">With love, laughter &amp; blessings</p>
        </Reveal>

        <h2 className="mt-6 max-w-full text-balance font-display text-[clamp(1.7rem,5.5vw,3.4rem)] font-light uppercase leading-none tracking-[0.12em]">
          <TextReveal text={inv.couple.displayName} by="word" stagger={0.18} />
        </h2>

        <Reveal delay={0.3} className="mt-6">
          <Divider className="!text-gold-light" />
        </Reveal>

        <Reveal delay={0.4} className="mt-7 flex max-w-md flex-col items-center gap-3">
          <p className="font-display text-lg italic leading-snug text-on-deep/90 sm:text-xl">We look forward to celebrating with you.</p>
          <p className="text-[0.72rem] uppercase tracking-[0.22em] text-on-deep-soft">{longDate(inv.weddingDate, inv.timeZone)}</p>
          <p className="text-[0.72rem] uppercase tracking-[0.22em] text-gold-light">
            {inv.venue.name}
            <span className="mx-2 text-gold/50" aria-hidden="true">
              ·
            </span>
            {inv.hero.city}
          </p>
        </Reveal>

        <Reveal delay={0.5} className="mt-9">
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="btn btn-outline btn-sm"
          >
            <ArrowUp size={15} strokeWidth={1.5} aria-hidden="true" />
            Back to the beginning
          </button>
        </Reveal>

        <p className="mt-6 text-[0.68rem] uppercase tracking-[0.28em] text-on-deep-soft/80">
          {inv.couple.monogram} · {new Date(inv.weddingDate).getFullYear()}
        </p>
      </div>
    </footer>
  );
}
