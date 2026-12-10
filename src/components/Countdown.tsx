import { useEffect, useState } from 'react';
import { AnimatePresence, m } from 'motion/react';
import { useInvitation } from '../context/InvitationContext';
import { useCountdown } from '../lib/hooks';
import { fmt, longDate, pad } from '../lib/dates';
import { Container, Section, SectionHeading } from './ui/Section';
import { Reveal, EASE } from './ui/Reveal';
import { CornerFrame } from './ui/Ornaments';

function Digits({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center px-0.5 py-5 sm:px-4 sm:py-10">
      <div
        className="font-display text-[clamp(2rem,10.5vw,5.4rem)] font-light leading-none text-fg tabular-nums"
        aria-hidden="true"
      >
        {pad(value)}
      </div>
      <span className="mt-3 text-[0.62rem] uppercase tracking-[0.14em] text-accent sm:text-xs sm:tracking-[0.28em]">{label}</span>
    </div>
  );
}

export function Countdown() {
  const { inv } = useInvitation();
  const [onScreen, setOnScreen] = useState(true);
  const c = useCountdown(inv.countdownDate, onScreen);
  const when = new Date(inv.countdownDate);

  useEffect(() => {
    const el = document.getElementById('countdown');
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setOnScreen(!!e?.isIntersecting), { rootMargin: '240px 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const summary = c.done
    ? 'The wedding day has arrived'
    : `${c.days} days, ${c.hours} hours and ${c.minutes} minutes until the wedding`;

  const hoursSince = c.elapsed / 3_600_000;
  const doneLine =
    hoursSince < 30
      ? { script: 'Today, two hearts become one', sub: 'The celebrations are underway — thank you for your blessings.' }
      : { script: 'With your blessings, we are married', sub: 'Thank you for being part of our story.' };

  return (
    <Section id="countdown" tone="light" labelledBy="countdown-title" className="!py-16 sm:!py-28" pattern>
      <Container>
        <SectionHeading id="countdown-title" eyebrow="Save the moment" title="Until We Become One" />

        <Reveal kind="scale" duration={1.1}>
          <div className="relative mx-auto max-w-4xl border border-line p-2 sm:p-5">
            <CornerFrame size={36} className="-m-px" />
            <div className="bg-card/60">
              <AnimatePresence mode="wait" initial={false}>
                {c.done ? (
                  <m.div
                    key="done"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.8, ease: EASE }}
                    className="px-5 py-12 text-center sm:py-16"
                  >
                    <p className="script text-shimmer pb-2 text-[clamp(2.1rem,8vw,4.2rem)]">{doneLine.script}</p>
                    <p className="lede mx-auto mt-4">{doneLine.sub}</p>
                  </m.div>
                ) : (
                  <m.div
                    key="live"
                    role="timer"
                    aria-label={summary}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="grid grid-cols-4 divide-x divide-line"
                  >
                    <Digits value={c.days} label={c.days === 1 ? 'Day' : 'Days'} />
                    <Digits value={c.hours} label="Hours" />
                    <Digits value={c.minutes} label="Minutes" />
                    <Digits value={c.seconds} label="Seconds" />
                  </m.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.15} className="mt-8 text-center sm:mt-10">
          <p className="text-balance font-display text-lg italic text-fg-soft sm:text-xl">
            {longDate(when, inv.timeZone)} · {fmt(when, inv.timeZone, { hour: 'numeric', minute: '2-digit', hour12: true }, 'en-US')} · {inv.hero.city}
          </p>
        </Reveal>
      </Container>
    </Section>
  );
}
