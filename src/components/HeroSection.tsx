import { type ReactNode } from 'react';
import { m } from 'motion/react';
import { MapPin } from 'lucide-react';
import { useInvitation } from '../context/InvitationContext';
import { dayNum, fmt, weekday } from '../lib/dates';
import { Divider, Mandala } from './ui/Ornaments';
import { HeroPicture } from './ui/HeroPicture';
import { Particles } from './ui/Particles';
import { TextReveal } from './ui/TextReveal';
import { EASE } from './ui/Reveal';

function Enter({ show, delay, children, className }: { show: boolean; delay: number; children: ReactNode; className?: string }) {
  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y: 18 }}
      animate={show ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
      transition={{ duration: 0.9, delay, ease: EASE }}
    >
      {children}
    </m.div>
  );
}

export function HeroSection() {
  const { inv, opened } = useInvitation();

  const d = new Date(inv.weddingDate);
  const tz = inv.timeZone;

  return (
    <section
      id="top"
      aria-label="Invitation"
      className="tone-dark grain relative isolate flex min-h-[100svh] items-center justify-center overflow-hidden bg-deep-2 text-fg"
    >
      <div className="absolute inset-0 -z-20">
        <HeroPicture priority position="center 30%" />
      </div>
      <div className="absolute inset-0 -z-10 bg-linear-to-b from-deep-2/85 via-deep-2/40 to-deep-2/95" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,transparent_20%,rgba(8,2,4,0.72)_100%)]" />

      <Mandala className="absolute left-1/2 top-1/2 -z-10 h-[72vmin] w-[72vmin] -translate-x-1/2 -translate-y-1/2 text-gold-light opacity-[0.07] md:h-[110vmin] md:w-[110vmin] md:animate-spin-slower" />
      {opened && <Particles desktopOnly count={22} className="-z-10" />}

      <div className="relative flex w-full max-w-5xl flex-col items-center px-5 py-24 text-center sm:px-6 sm:py-32">
        <Enter show={opened} delay={0.05}>
          <p className="eyebrow !text-gold-light">Together with their families</p>
        </Enter>

        <h1
          className="mt-6 flex flex-col items-center sm:mt-10 xl:flex-row xl:items-baseline xl:gap-8 xl:[--name-cap:min(6.6rem,calc((100vw_-_14rem)/14))]"
          aria-label={`${inv.groom.name} and ${inv.bride.name}`}
        >
          <TextReveal text={inv.groom.name} by="char" show={opened} delay={0.15} className="name-xl" />
          <m.span
            aria-hidden="true"
            className="script text-shimmer my-1 px-4 text-[clamp(3.4rem,14vw,7rem)] leading-[0.7] xl:my-0 xl:px-2 xl:text-[5.5rem]"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={opened ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.85 }}
            transition={{ duration: 0.9, delay: 0.45, ease: EASE }}
          >
            &amp;
          </m.span>
          <TextReveal text={inv.bride.name} by="char" show={opened} delay={0.3} className="name-xl" />
        </h1>

        <Enter show={opened} delay={0.55} className="mt-6 sm:mt-10">
          <p className="script text-[clamp(1.45rem,5vw,2.3rem)] text-on-deep/90">invite you to celebrate their wedding</p>
        </Enter>

        <Enter show={opened} delay={0.65} className="mt-6 w-full sm:mt-8">
          <Divider className="!text-gold-light" />
        </Enter>

        <Enter show={opened} delay={0.75} className="mt-6 max-w-full sm:mt-8">
          <p className="eyebrow !text-on-deep-soft">{weekday(d, tz)}</p>
          <p className="mt-3 flex max-w-full flex-wrap items-center justify-center gap-x-3 gap-y-1 font-display text-[clamp(1.35rem,5.4vw,3.2rem)] font-light uppercase leading-none tracking-[0.12em] sm:gap-x-6 sm:tracking-[0.16em]">
            <span>{dayNum(d, tz)}</span>
            <span className="text-gold-light/75" aria-hidden="true">
              ·
            </span>
            <span>{fmt(d, tz, { month: 'long' }, 'en-GB')}</span>
            <span className="text-gold-light/75" aria-hidden="true">
              ·
            </span>
            <span>{fmt(d, tz, { year: 'numeric' }, 'en-GB')}</span>
          </p>
        </Enter>

        <Enter show={opened} delay={0.85} className="mt-6">
          <p className="flex flex-col items-center gap-1.5 text-sm tracking-[0.16em] text-on-deep/90 sm:text-base">
            <MapPin size={16} strokeWidth={1.4} className="text-gold-light" aria-hidden="true" />
            <span>{inv.venue.name}</span>
            <span className="text-on-deep-soft">{inv.hero.city}</span>
          </p>
        </Enter>
      </div>

      <Enter show={opened} delay={1} className="absolute bottom-[max(1.25rem,env(safe-area-inset-bottom))] left-1/2 -translate-x-1/2">
        <a href="#countdown" className="flex flex-col items-center gap-3 text-on-deep-soft" aria-label="Scroll to the countdown">
          <span className="eyebrow !text-[0.62rem] !text-on-deep-soft">Scroll</span>
          <span className="relative block h-10 w-px overflow-hidden bg-gold-light/25">
            <span className="absolute inset-0 animate-[scroll-cue_2.4s_ease-in-out_infinite] bg-gold-light" />
          </span>
        </a>
      </Enter>
    </section>
  );
}
