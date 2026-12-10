import { useRef, useState } from 'react';
import { useInView } from 'motion/react';
import { ExternalLink, MapPin, Navigation } from 'lucide-react';
import { useInvitation } from '../context/InvitationContext';
import { mapsDirectionsUrl, mapsEmbedUrl } from '../lib/calendar';
import { longDate, timeRange, toInstant } from '../lib/dates';
import { cn } from '../lib/cn';
import { CornerFrame } from './ui/Ornaments';
import { Reveal } from './ui/Reveal';
import { Container, Section, SectionHeading } from './ui/Section';

export function VenueSection() {
  const { inv } = useInvitation();
  const tz = inv.timeZone;
  const venue = inv.venue;
  const events = [...inv.events].sort((a, b) => (a.date + a.startTime).localeCompare(b.date + b.startTime));

  const mapRef = useRef<HTMLDivElement>(null);
  const seen = useInView(mapRef, { once: true, margin: '300px 0px' });
  const [mapLoaded, setMapLoaded] = useState(false);

  return (
    <Section id="venue" tone="light" pattern labelledBy="venue-title">
      <Container>
        <SectionHeading
          id="venue-title"
          eyebrow="The venue"
          title="Find Your Way To Us"
          subtitle={`Every celebration is held at ${venue.name}.`}
        />

        <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          <Reveal kind="scale" duration={1.5} className="lg:col-span-7">
            <div ref={mapRef} className="relative h-full min-h-[22rem] border border-line bg-paper-2 p-2 sm:p-3 lg:min-h-[32rem]" style={{ borderRadius: 'var(--r-card)' }}>
              <CornerFrame size={40} className="m-0.5" />
              <div className="relative h-full min-h-[20rem] overflow-hidden bg-paper-2 lg:min-h-[30rem]">
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-8 text-center text-fg-soft">
                  <MapPin size={30} strokeWidth={1.2} className="text-accent" aria-hidden="true" />
                  <p className="font-display text-xl text-fg">{venue.name}</p>
                  <p className="text-sm">{venue.address}</p>
                </div>
                {seen && (
                  <iframe
                    title={`Map showing ${venue.name}`}
                    src={mapsEmbedUrl(venue)}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                    onLoad={() => setMapLoaded(true)}
                    className={cn(
                      'absolute inset-0 h-full w-full border-0 transition-opacity duration-1000',
                      mapLoaded ? 'opacity-100' : 'opacity-0',
                      '[filter:saturate(0.75)_sepia(0.22)_contrast(1.02)]',
                    )}
                  />
                )}
              </div>
            </div>
          </Reveal>

          <div className="flex flex-col justify-center lg:col-span-5">
            <p className="eyebrow">{venue.city}</p>
            <h3 className="mt-3 font-display text-[clamp(2.1rem,6vw,3rem)] font-light leading-tight text-fg">{venue.name}</h3>
            <address className="mt-4 text-lg not-italic text-fg-soft">{venue.address}</address>

            {events.length > 0 && (
              <ul className="mt-7 space-y-3 border-y border-line py-6">
                {events.map((ev) => (
                  <li key={ev.id} className="flex items-baseline justify-between gap-4">
                    <span className="font-display text-xl uppercase tracking-[0.1em] text-fg">{ev.name}</span>
                    <span className="text-right text-sm text-fg-soft">
                      {longDate(toInstant(ev.date, '12:00', inv.utcOffset), tz).replace(/ 20\d\d$/, '')}
                      <span aria-hidden="true"> · </span>
                      <span className={ev.timeNote ? 'font-deva' : undefined} lang={ev.timeNote ? 'hi' : undefined}>
                        {timeRange(ev, tz, inv.utcOffset)}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-8 flex flex-wrap gap-3">
              <a className="btn btn-solid" href={mapsDirectionsUrl(venue)} target="_blank" rel="noopener noreferrer">
                <Navigation size={15} strokeWidth={1.6} aria-hidden="true" />
                Get Directions
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              <a className="btn btn-outline" href={venue.mapsUrl} target="_blank" rel="noopener noreferrer">
                <ExternalLink size={15} strokeWidth={1.5} aria-hidden="true" />
                Open in Google Maps
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
