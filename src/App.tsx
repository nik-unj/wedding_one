import { LazyMotion, MotionConfig, domAnimation } from 'motion/react';
import { Countdown } from './components/Countdown';
import { CoupleSection } from './components/CoupleSection';
import { EventTimeline } from './components/EventTimeline';
import { Footer } from './components/Footer';
import { Gallery } from './components/Gallery';
import { HeroSection } from './components/HeroSection';
import { MusicPlayer } from './components/MusicPlayer';
import { Navigation } from './components/Navigation';
import { OpeningExperience } from './components/OpeningExperience';
import { ScratchReveal } from './components/ScratchReveal';
import { VenueSection } from './components/VenueSection';
import { InvitationProvider, useInvitation } from './context/InvitationContext';
import { invitation } from './data/invitation';

function Experience() {
  const { opened } = useInvitation();
  return (
    <div className="tone-light">
      <a className="skip-link" href="#main">
        Skip to invitation
      </a>
      <OpeningExperience />
      <Navigation />

      {/* `inert` keeps keyboard/AT focus on the cover until the invitation is opened */}
      <main id="main" inert={!opened}>
        <HeroSection />
        <Countdown />
        <ScratchReveal />
        <CoupleSection />
        <EventTimeline />
        <Gallery />
        <VenueSection />
      </main>
      <Footer />

      {/* floating controls */}
      <div
        inert={!opened ? true : undefined}
        className="tone-dark pointer-events-none fixed bottom-0 right-0 z-50 px-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-6"
      >
        <div className="pointer-events-auto">
          <MusicPlayer />
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    // reducedMotion="user": transform/layout animations are skipped for guests who ask for less motion
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation} strict>
        <InvitationProvider inv={invitation}>
          <Experience />
        </InvitationProvider>
      </LazyMotion>
    </MotionConfig>
  );
}
