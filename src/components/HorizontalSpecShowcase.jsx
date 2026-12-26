import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Zap, Award, Wind, Shield, ArrowRight } from 'lucide-react';
import { useScroll } from '../context/ScrollContext';

gsap.registerPlugin(ScrollTrigger);

const SPEC_CARDS = [
  {
    id: "mass",
    index: "01",
    metric: "1,280 G",
    title: "Autoclave Monocoque Mass",
    tag: "FEATHERWEIGHT COMPOSITE",
    icon: Zap,
    accent: "#00e5ff",
    badge: "SUB-KILOGRAM DISTRIBUTION",
    description: "Cured at 7 bars of pressure in zero-void aerospace autoclaves. Precision resin extraction eliminates dead weight while optimizing multi-directional impact attenuation across a 50:50 neutral center-of-gravity.",
    highlights: [
      { label: "Shell Mass", value: "980 G" },
      { label: "EPS Core", value: "220 G" },
      { label: "Visor & Pivot", value: "80 G" },
      { label: "Weight Delta", value: "-320 G Lighter" }
    ]
  },
  {
    id: "homologation",
    index: "02",
    metric: "FIM & ECE",
    title: "FRHPhe-01 & 22.06 Dual Certified",
    tag: "GRAND PRIX ACCREDITED",
    icon: Award,
    accent: "#3b82f6",
    badge: "MOTOGP & WSBK HOMOLOGATED",
    description: "Surpasses stringent FIM Grand Prix racing mandates for multi-directional oblique energy dissipation. Tested against high-velocity hemispherical and kerbstone anvils at impact velocities beyond 8.2 m/s.",
    highlights: [
      { label: "Rotational Safety", value: "< 2,750 rad/s²" },
      { label: "Oblique Margin", value: "+48% Buffer" },
      { label: "Visor Resistance", value: "Class 1 Steel Pen" },
      { label: "Homologation ID", value: "FRH-2026-MO" }
    ]
  },
  {
    id: "aero",
    index: "03",
    metric: "0.284 Cd",
    title: "Neutral-Lift Drag Index",
    tag: "STUTTGART TUNNEL VALIDATED",
    icon: Wind,
    accent: "#6366f1",
    badge: "ZERO CERVICAL BUFFETING",
    description: "Computational fluid dynamics sculpted in acoustic wind tunnels up to 350 km/h. Dual active rear vortex winglets eliminate helmet lift and lateral chin oscillation during 200+ mph straightaways.",
    highlights: [
      { label: "Drag Coefficient", value: "0.284 Cd (300 km/h)" },
      { label: "Aerodynamic Lift", value: "0.00 kg Neutral" },
      { label: "Lateral Stability", value: "-78% Oscillation" },
      { label: "Venturi Air Flow", value: "18 L/Sec" }
    ]
  },
  {
    id: "ballistic",
    index: "04",
    metric: "TORAY T1100",
    title: "Ballistic Aramid Matrix",
    tag: "AEROSPACE 3K TWILL WEAVE",
    icon: Shield,
    accent: "#a855f7",
    badge: "7,050 MPA TENSILE CORE",
    description: "Sourced from Torayca Japan: the highest tensile strength carbon fiber commercially manufactured, interwoven with high-modulus aramid ballistic filaments and cured with nanoparticle toughened epoxy.",
    highlights: [
      { label: "Tensile Strength", value: "7,050 MPa" },
      { label: "Tensile Modulus", value: "324 GPa" },
      { label: "Weave Structure", value: "3K Multi-Axial" },
      { label: "Autoclave Pressure", value: "7.0 Bar Cured" }
    ]
  }
];

export default function HorizontalSpecShowcase() {
  const containerRef = useRef(null);
  const trackRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  const { velocity } = useScroll();

  useEffect(() => {
    if (!containerRef.current || !trackRef.current) return;

    const ctx = gsap.context(() => {
      const track = trackRef.current;
      const getScrollDistance = () => track.scrollWidth - window.innerWidth;

      gsap.to(track, {
        x: () => -getScrollDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          pin: true,
          start: "top top",
          end: () => `+=${getScrollDistance() + 600}`,
          scrub: 0.25,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            setProgress(self.progress);
            const idx = Math.min(
              SPEC_CARDS.length - 1,
              Math.max(0, Math.floor(self.progress * SPEC_CARDS.length))
            );
            setActiveIndex(idx);
          }
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-screen bg-black overflow-hidden flex flex-col justify-between border-t border-neutral-900 py-4 sm:py-6"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-[700px] h-[700px] bg-blue-600/5 blur-[160px] pointer-events-none rounded-full" />
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[500px] h-[500px] bg-cyan-500/5 blur-[160px] pointer-events-none rounded-full" />

      {/* Top Header & Telemetry Status Bar */}
      <div className="relative z-20 px-6 md:px-16 pt-2 sm:pt-4 pb-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-white/10 shrink-0">
        <div>
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-cyan-400">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            <span>Horizontal Specification Dossier</span>
          </div>
          <h3 className="font-display text-xl sm:text-2xl md:text-3xl font-black text-white uppercase tracking-tight mt-0.5">
            CRITICAL ENGINEERING SPECIFICATIONS
          </h3>
        </div>

        {/* Realtime Card Index & Scrub Indicator */}
        <div className="flex items-center gap-4 font-mono text-xs shrink-0">
          <div className="flex items-center gap-1.5 text-neutral-400">
            <span>STAGE</span>
            <span className="font-bold text-cyan-400 text-sm">
              0{activeIndex + 1}
            </span>
            <span className="text-neutral-600">/</span>
            <span>04</span>
          </div>

          {/* Mini Step Pills */}
          <div className="flex items-center gap-1.5">
            {SPEC_CARDS.map((card, i) => (
              <div
                key={card.id}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  activeIndex === i
                    ? 'w-8 bg-cyan-400 shadow-[0_0_8px_rgba(0,229,255,0.8)]'
                    : 'w-3 bg-neutral-800'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Pinned Horizontal Track (flexible vertical height that never clips content) */}
      <div className="relative z-10 flex-1 flex items-center overflow-hidden my-auto py-2">
        <div
          ref={trackRef}
          className="flex items-center gap-6 md:gap-12 pl-[6vw] pr-[12vw] will-change-transform"
        >
          {SPEC_CARDS.map((card, idx) => {
            const Icon = card.icon;
            const isCurrent = activeIndex === idx;

            return (
              <div
                key={card.id}
                className={`w-[85vw] md:w-[70vw] lg:w-[62vw] max-w-4xl h-[66vh] min-h-[410px] max-h-[480px] shrink-0 rounded-3xl p-6 sm:p-8 lg:p-9 glass-panel-glow border transition-all duration-500 relative overflow-hidden flex flex-col justify-between ${
                  isCurrent
                    ? 'border-cyan-400/50 shadow-[0_30px_70px_rgba(0,0,0,0.8),0_0_40px_rgba(0,229,255,0.08)] bg-neutral-950/80'
                    : 'border-white/10 opacity-70 bg-neutral-950/60'
                }`}
              >
                {/* Ambient Card Corner Glow */}
                <div
                  className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 rounded-full blur-3xl pointer-events-none opacity-20"
                  style={{ backgroundColor: card.accent }}
                />

                {/* Card Top: Index, Badge & Icon (shrink-0) */}
                <div className="relative z-10 flex items-center justify-between gap-4 shrink-0">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-sm font-bold text-cyan-400">
                      {card.index} //
                    </span>
                    <span className="px-3 py-0.5 rounded-full bg-white/5 border border-white/10 font-mono text-[10px] sm:text-[11px] text-neutral-300 uppercase tracking-wider">
                      {card.tag}
                    </span>
                  </div>

                  <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-cyan-400 shadow-inner shrink-0">
                    <Icon className="w-5 h-5 sm:w-5.5 sm:h-5.5" />
                  </div>
                </div>

                {/* Card Center: Headline & Narrative (flex-1 with min-h-0 so it scales cleanly) */}
                <div className="relative z-10 flex-1 flex flex-col justify-center min-h-0 py-2 sm:py-3">
                  <div className="font-mono text-[10px] sm:text-xs text-neutral-400 uppercase tracking-widest mb-1">
                    {card.badge}
                  </div>
                  <h4 className="font-display text-3xl sm:text-4xl md:text-5xl font-black text-white uppercase tracking-tight leading-tight">
                    {card.metric}
                  </h4>
                  <div className="font-sans text-sm sm:text-base font-semibold text-neutral-200 mt-1">
                    {card.title}
                  </div>
                  <p className="mt-2 text-xs sm:text-[13px] text-neutral-400 font-sans leading-relaxed max-w-2xl">
                    {card.description}
                  </p>
                </div>

                {/* Card Bottom: 4-Column Technical Micro-Grid (shrink-0 with ample padding, never cut off) */}
                <div className="relative z-10 pt-4 sm:pt-5 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 font-mono text-xs shrink-0">
                  {card.highlights.map((h, i) => (
                    <div key={i} className="space-y-0.5 min-w-0">
                      <div className="text-[10px] text-neutral-500 uppercase tracking-wider truncate">
                        {h.label}
                      </div>
                      <div className="font-bold text-white tracking-wide text-xs sm:text-sm truncate">
                        {h.value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Visual Scrub Line */}
      <div className="relative z-20 px-6 md:px-16 pt-2 pb-2 flex items-center justify-between text-xs font-mono text-neutral-500 shrink-0">
        <span className="flex items-center gap-2">
          <span>SCROLL DOWN TO ADVANCE CARDS</span>
          <ArrowRight className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
        </span>
        <div className="w-48 h-1 bg-neutral-900 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full transition-all duration-75"
            style={{ width: `${Math.max(5, progress * 100)}%` }}
          />
        </div>
      </div>
    </div>
  );
}
