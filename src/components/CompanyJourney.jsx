import React, { useState, useRef } from 'react';
import { Sparkles, Flag, Rocket, Cpu, Layers, CheckCircle2 } from 'lucide-react';

const JOURNEY_MILESTONES = [
  {
    year: "2018",
    phase: "GENESIS",
    title: "Aerospace Skunkworks Inception",
    location: "Modena, Italy",
    icon: Rocket,
    highlight: "Zero-Compromise Pact",
    description: "Founded in an unassuming hangar near Modena by three former Formula 1 aerodynamic engineers and a veteran Isle of Man TT racer. Their premise was singular: conventional motorcycle helmets were designed around commercial mold economies rather than pure kinetic physics.",
    stats: { metric: "0.284 Cd", label: "Initial Wind Tunnel Benchmark" },
    tag: "AERODYNAMICS"
  },
  {
    year: "2020",
    phase: "INNOVATION",
    title: "Zero-Void Autoclave Breakthrough",
    location: "Stuttgart, Germany",
    icon: Layers,
    highlight: "Patented Resin Matrix",
    description: "After 18 months of autoclave trial iterations, AEROX patented a specialized vacuum-infusion thermoset resin matrix. By eliminating microscopic air voids in the carbon weave, structural rigidity surged by 44% while shaving 320 grams off standard shell mass.",
    stats: { metric: "-320 G", label: "Mass Reduction vs Market Standard" },
    tag: "MATERIALS SCIENCE"
  },
  {
    year: "2022",
    phase: "VALIDATION",
    title: "The Isle of Man TT & GP Baptism",
    location: "Snaefell Mountain Course",
    icon: Flag,
    highlight: "340+ KM/H Track Proof",
    description: "Subjected to the world's most unforgiving road race. Riders encountered violent coastal crosswinds and brutal surface transitions. The AEROX rear vortex winglets held the head rock-steady without neck strain, claiming two podium finishes in debut season.",
    stats: { metric: "342 KM/H", label: "Peak Velocity Zero Lift Recorded" },
    tag: "TRACK TESTING"
  },
  {
    year: "2024",
    phase: "MASTERY",
    title: "Acoustic Venturi & Class 1 Optics",
    location: "Zurich Acoustic Labs",
    icon: Cpu,
    highlight: "14dB Sound Dampening",
    description: "Sound engineers developed internal Helmholtz acoustic resonators tuned to dissipate high-frequency wind buffeting while maintaining audible engine RPM harmonics. Combined with a Class 1 distortion-free toric visor, rider fatigue dropped dramatically over endurance stints.",
    stats: { metric: "-14 dB", label: "Acoustic Wind Roar Attenuation" },
    tag: "ACOUSTIC ENGINEERING"
  },
  {
    year: "2026",
    phase: "APEX",
    title: "The Hyper-Velocity Standard",
    location: "Global Ateliers",
    icon: Sparkles,
    highlight: "Bespoke Cranial Scanning",
    description: "The culmination of eight years of uncompromising development. Each helmet is now individually laser-scanned to the rider's cranial anatomy, cured with Toray T1100 aerospace fibers, and hand-finished with serial certification for discerning racers worldwide.",
    stats: { metric: "100%", label: "Hand-Finished Serial Traceability" },
    tag: "HORIZON STANDARD"
  }
];

// Interactive 3D tilt glass card component with stack depth
function StackingGlassCard({ milestone, index }) {
  const cardRef = useRef(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rX = ((y - centerY) / centerY) * -8;
    const rY = ((x - centerX) / centerX) * 8;

    setRotateX(rX);
    setRotateY(rY);
    setGlarePos({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
      opacity: 0.3
    });
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
    setGlarePos((prev) => ({ ...prev, opacity: 0 }));
  };

  const IconComponent = milestone.icon;
  // Calculate progressive sticky top offset so cards stack like a tactile dossier deck
  const stickyTop = 110 + index * 26;

  return (
    <div
      style={{
        top: `${stickyTop}px`,
        zIndex: 10 + index
      }}
      className="sticky w-full mb-12 will-change-transform"
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
          transition: 'transform 0.2s cubic-bezier(0.2, 0, 0, 1)'
        }}
        className="relative w-full rounded-3xl p-8 md:p-10 glass-panel-glow border border-white/20 overflow-hidden shadow-[0_25px_60px_rgba(0,0,0,0.8)] backdrop-blur-2xl bg-neutral-950/75 transition-all duration-300"
      >
        {/* Specular glare overlay following mouse */}
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            background: `radial-gradient(circle at ${glarePos.x}% ${glarePos.y}%, rgba(255,255,255,${glarePos.opacity}) 0%, rgba(255,255,255,0) 60%)`
          }}
        />

        {/* Ambient background glow */}
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-56 h-56 rounded-full bg-blue-500/15 blur-3xl pointer-events-none" />

        {/* Header with Year & Phase Badge */}
        <div className="relative z-10 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="font-display text-4xl md:text-5xl font-black text-white tracking-tighter">
              {milestone.year}
            </span>
            <div className="h-8 w-px bg-white/20" />
            <span className="font-mono text-xs text-cyan-400 uppercase tracking-widest px-2.5 py-1 rounded bg-cyan-500/10 border border-cyan-400/30">
              {milestone.phase}
            </span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-cyan-400 shadow-inner">
            <IconComponent className="w-6 h-6" />
          </div>
        </div>

        {/* Title & Location */}
        <div className="relative z-10 mt-6">
          <div className="font-mono text-xs text-neutral-400 tracking-wider uppercase">
            {milestone.location}
          </div>
          <h3 className="font-display text-2xl md:text-3xl font-bold text-white tracking-tight mt-1">
            {milestone.title}
          </h3>
        </div>

        {/* Description */}
        <p className="relative z-10 mt-4 text-sm md:text-base text-neutral-300 leading-relaxed font-sans max-w-2xl">
          {milestone.description}
        </p>

        {/* Footer Metrics & Tag */}
        <div className="relative z-10 mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="font-mono text-xl md:text-2xl font-bold text-white tracking-tight">
              {milestone.stats.metric}
            </div>
            <div className="font-mono text-[11px] text-neutral-400 uppercase tracking-wider">
              {milestone.stats.label}
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs font-mono text-cyan-400">
            <CheckCircle2 className="w-4 h-4 text-cyan-400" />
            <span>{milestone.highlight}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CompanyJourney() {
  return (
    <section id="journey" className="relative w-full bg-black py-32 md:py-48 px-6 md:px-12 overflow-hidden border-t border-neutral-900">
      {/* Background radial spotlights */}
      <div className="absolute top-1/4 -left-48 w-96 h-96 bg-blue-600/10 blur-[160px] pointer-events-none rounded-full" />
      <div className="absolute bottom-1/4 -right-48 w-96 h-96 bg-cyan-600/10 blur-[160px] pointer-events-none rounded-full" />

      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20 md:mb-28">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel border border-white/10 text-cyan-400 font-mono text-xs uppercase tracking-widest mb-4">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>Animation 4 // 3D Stacking Dossier</span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-black text-white uppercase tracking-tight">
            OUR JOURNEY IN FLOATING GLASS
          </h2>
          <p className="mt-4 text-base md:text-lg text-neutral-400 font-sans leading-relaxed">
            From an underground Modena carbon laboratory to the international podium. Scroll to cycle through the stacking dossier of milestones that transformed hyper-velocity cranial protection.
          </p>
        </div>

        {/* 3D Stacking Cards Container */}
        <div className="relative w-full pb-24">
          {JOURNEY_MILESTONES.map((milestone, idx) => (
            <StackingGlassCard
              key={milestone.year}
              milestone={milestone}
              index={idx}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
