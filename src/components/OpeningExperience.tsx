import { useEffect, useRef, useState } from 'react';
import { m } from 'motion/react';
import { MailOpen } from 'lucide-react';
import { useInvitation } from '../context/InvitationContext';
import { useBodyScrollLock } from '../lib/hooks';
import { dayNum, fmt } from '../lib/dates';
import { CornerFrame, Mandala } from './ui/Ornaments';
import { HeroPicture } from './ui/HeroPicture';
import { TextReveal } from './ui/TextReveal';
import { EASE } from './ui/Reveal';
import { Particles } from './ui/Particles';

type Phase = 'idle' | 'opening' | 'done';

/** Door half. The image lives in a viewport-wide child so both halves line up. */
function Door({ side, opening }: { side: 'left' | 'right'; opening: boolean }) {
  const left = side === 'left';
  return (
    <m.div
      className={`absolute inset-y-0 w-1/2 overflow-hidden bg-deep-2 ${left ? 'left-0' : 'right-0'}`}
      animate={{ x: opening ? (left ? '-101%' : '101%') : '0%' }}
      transition={{ duration: 1.15, delay: 0.15, ease: [0.77, 0, 0.18, 1] }}
    >
      <div className={`absolute inset-y-0 w-[200%] ${left ? 'left-0' : 'right-0'}`}>
        <div className="absolute inset-0">
          <HeroPicture priority position="center 30%" />
          <div className="absolute inset-0 bg-linear-to-b from-deep-2/80 via-deep-2/45 to-deep-2/90" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(10,3,5,0.65)_100%)]" />
        </div>
      </div>
      <div
        className={`absolute inset-y-0 w-px bg-linear-to-b from-transparent via-gold-light to-transparent ${left ? 'right-0' : 'left-0'}`}
        style={{ boxShadow: '0 0 18px 2px color-mix(in srgb, var(--gold) 70%, transparent)' }}
      />
    </m.div>
  );
}

export function OpeningExperience() {
  const { inv, music, open, guest } = useInvitation();
  const [phase, setPhase] = useState<Phase>('idle');
  const [ready, setReady] = useState(false);
  const btnRef = useRef<HTMLButtonElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  useBodyScrollLock(phase !== 'done');

  useEffect(() => {
    const t = window.setTimeout(() => setReady(true), 120);
    btnRef.current?.focus({ preventScroll: true });
    return () => window.clearTimeout(t);
  }, []);

  const begin = () => {
    if (phase !== 'idle') return;
    setPhase('opening');
    void music.start(); // user gesture ⇒ audio is allowed
    window.setTimeout(open, 380);
    window.setTimeout(() => {
      setPhase('done');
      window.scrollTo(0, 0);
    }, 1550);
  };

  if (phase === 'done') return null;

  const opening = phase === 'opening';
  const d = new Date(inv.weddingDate);
  const month = fmt(d, inv.timeZone, { month: 'long' }, 'en-GB');
  const year = fmt(d, inv.timeZone, { year: 'numeric' }, 'en-GB');

  return (
    <div
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-label={`Invitation to the wedding of ${inv.couple.displayName}`}
      className="tone-dark fixed inset-0 z-[100] h-dvh overflow-hidden text-on-deep"
    >
      <Door side="left" opening={opening} />
      <Door side="right" opening={opening} />

      <div className="grain pointer-events-none absolute inset-0" />
      <Particles count={16} className={opening ? 'opacity-0 transition-opacity duration-500' : ''} />

      <div className="absolute inset-0 overflow-x-hidden overflow-y-auto">
        <m.div
          className="flex min-h-full flex-col items-center justify-center px-5 py-[max(1.25rem,env(safe-area-inset-top))] pb-[max(1.25rem,env(safe-area-inset-bottom))] text-center"
          initial={false}
          animate={opening ? { opacity: 0, y: -12 } : { opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: EASE }}
        >
          <Mandala className="absolute left-1/2 top-1/2 h-[78vmin] w-[78vmin] -translate-x-1/2 -translate-y-1/2 text-gold-light opacity-[0.1] md:h-[110vmin] md:w-[110vmin] md:animate-spin-slow" />
          <CornerFrame className="m-3 sm:m-8" size={52} />

          <m.div
            className="cover-names relative flex w-full max-w-3xl flex-col items-center"
            initial={{ opacity: 0, y: 16 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, ease: EASE }}
          >
            <p lang="hi" className="font-deva text-[clamp(1.2rem,4.4vw,1.9rem)] text-gold-light">
              {inv.hero.blessing}
            </p>
            <p className="eyebrow mt-2 !text-on-deep-soft sm:mt-3">{inv.hero.blessingEn}</p>

            {guest && (
              <p className="mt-4 font-display text-lg italic text-on-deep/80 sm:mt-6">Dear {guest}, you are cordially invited</p>
            )}

            <div className="mt-5 flex flex-col items-center gap-1 sm:mt-8">
              <p className="flex flex-col items-center">
                <TextReveal text={inv.groom.name} by="char" show={ready} delay={0.1} className="name-xl" />
                <span className="my-0.5 font-display text-3xl font-light text-gold-light sm:my-2 sm:text-5xl" aria-hidden="true">
                  ×
                </span>
                <TextReveal text={inv.bride.name} by="char" show={ready} delay={0.28} className="name-xl" />
              </p>
            </div>

            <m.p
              className="script mt-3 text-[clamp(1.45rem,5.5vw,2.4rem)] text-gold-light sm:mt-5"
              initial={{ opacity: 0 }}
              animate={ready ? { opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              are getting married
            </m.p>

            <m.div
              className="mt-4 flex max-w-full flex-wrap items-center justify-center gap-x-2 gap-y-1 font-display text-[clamp(0.95rem,4.2vw,1.65rem)] uppercase tracking-[0.14em] sm:mt-6 sm:gap-x-3 sm:tracking-[0.2em]"
              initial={{ opacity: 0 }}
              animate={ready ? { opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              <span>{dayNum(d, inv.timeZone)}</span>
              <span className="text-gold-light/80" aria-hidden="true">
                ·
              </span>
              <span>{month}</span>
              <span className="text-gold-light/80" aria-hidden="true">
                ·
              </span>
              <span>{year}</span>
            </m.div>
            <p className="eyebrow mt-2 !text-on-deep-soft">{inv.hero.city}</p>

            <m.div
              className="mt-6 flex flex-col items-center gap-3 sm:mt-10"
              initial={{ opacity: 0, y: 8 }}
              animate={ready ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.45, ease: EASE }}
            >
              <span className="relative inline-flex">
                <span className="absolute inset-0 animate-[ring-pulse_3.2s_ease-out_infinite] rounded-full border border-gold-light" aria-hidden="true" />
                <button ref={btnRef} type="button" onClick={begin} className="btn btn-solid relative !px-8 !py-4 sm:!px-9">
                  <MailOpen size={16} strokeWidth={1.5} aria-hidden="true" />
                  Open Invitation
                </button>
              </span>
              <p className="animate-soft-pulse font-display text-sm italic tracking-[0.16em] text-on-deep-soft">Tap to open</p>
            </m.div>
          </m.div>
        </m.div>
      </div>
    </div>
  );
}
