import { useMemo } from 'react';
import { useInvitation } from '../context/InvitationContext';
import { EventCard } from './EventCard';
import { Particles } from './ui/Particles';
import { Container, Section, SectionHeading } from './ui/Section';

export function EventTimeline() {
  const { inv } = useInvitation();

  const events = useMemo(() => [...inv.events].sort((a, b) => (a.date + a.startTime).localeCompare(b.date + b.startTime)), [inv.events]);
  const dayOf = useMemo(() => {
    const dates = Array.from(new Set(events.map((e) => e.date)));
    return (date: string) => dates.indexOf(date) + 1;
  }, [events]);

  return (
    <Section id="events" tone="dark" pattern labelledBy="events-title" className="grain">
      <Particles desktopOnly count={18} className="-z-10 opacity-70" />
      <Container>
        <SectionHeading
          id="events-title"
          eyebrow="Join us for"
          title="Wedding Celebrations"
          subtitle="Days of colour, music and blessings — we would be honoured to have you with us for every one of them."
        />

        <div className="relative">
          <div className="pointer-events-none absolute bottom-0 left-[1.1rem] top-0 w-px lg:left-1/2 lg:-translate-x-1/2" aria-hidden="true">
            <div className="absolute inset-0 bg-line" />
            <div className="thread-draw absolute inset-0 bg-linear-to-b from-gold via-gold-light to-gold" />
          </div>
          <ol className="list-none">
            {events.map((ev, i) => (
              <li key={ev.id}>
                <EventCard event={ev} day={dayOf(ev.date)} index={i} />
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </Section>
  );
}
