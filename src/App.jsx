import React, { useState } from 'react';
import { ScrollProvider } from './context/ScrollContext';
import MagneticInspectionCursor from './components/MagneticInspectionCursor';
import IntroBlackScreen from './components/IntroBlackScreen';
import Navbar from './components/Navbar';
import HelmetScrollSequence from './components/HelmetScrollSequence';
import BrandReveal from './components/BrandReveal';
import HelmetExplosionSequence from './components/HelmetExplosionSequence';
import CompanyJourney from './components/CompanyJourney';
import OwnerWords from './components/OwnerWords';
import OfficialInfoAndContact from './components/OfficialInfoAndContact';
import Footer from './components/Footer';
import ConceptLabel from './components/ConceptLabel';

export default function App() {
  const [introFinished, setIntroFinished] = useState(false);

  return (
    <ScrollProvider locked={!introFinished}>
      {/* Aerodynamic Inspection Reticle & Magnetic Cursor */}
      <MagneticInspectionCursor />
      <ConceptLabel />

      <main className="overflow-x-clip w-full max-w-full bg-black text-white relative min-h-screen">
        {/* 
          Pure Black Screen Intro:
          Holds pure black for 1 second, then dissolves out and unlocks scroll
        */}
        <IntroBlackScreen onComplete={() => setIntroFinished(true)} />

        {/* Floating Glass Pill Navigation Bar */}
        <Navbar visible={introFinished} />

        {/* 
          Section 1: Scroll-Based Helmet 360 Exterior Animation (179 frames)
          + Lenis Smooth Inertial Flywheel Physics
          + Dynamic Wind-Tunnel Slipstream & Velocity Flare
        */}
        <HelmetScrollSequence introFinished={introFinished} />

        {/* 
          Section 2: Brand & Company Name Display
          + "AEROX CORSE — Hyper-Velocity Cranial Architecture"
          + Scrubbed Kinetic Word Illumination
          + 4-Column Specification Bento
        */}
        <BrandReveal />

        {/* 
          Section 2.5: Helmet Internal Deconstruction & Reassembly Kinetics (192 frames)
          + "Want to view helmet from inside?"
          + Pinned viewport with Lenis smooth scrolling
          + Deconstruction (explosion) -> Peak expansion -> Magnetic Reassembly lock
          + 5-Phase dynamic telemetry milestones
        */}
        <HelmetExplosionSequence />

        {/* 
          Section 3: Company Journey in Floating Glassmorphism Cards
          + 3D Stacking Dossier Deck with Depth & Specular Glare
        */}
        <CompanyJourney />

        {/* 
          Section 4: Helmet Company Owner's Words
          + Scrubbed Kinetic Quote
          + Realtime Helmholtz Acoustic Waveform Visualizer (-14dB Attenuation)
        */}
        <OwnerWords />

        {/* 
          Section 5: Atelier network & concept project note
        */}
        <OfficialInfoAndContact />

        {/* Footer with the fictional-brand notice */}
        <Footer />
      </main>
    </ScrollProvider>
  );
}
