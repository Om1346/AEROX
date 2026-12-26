import React from 'react';
import { ArrowUpRight, ArrowDown } from 'lucide-react';
import ScrubbedText from './ScrubbedText';
import HorizontalSpecShowcase from './HorizontalSpecShowcase';

export default function BrandReveal() {
  return (
    <section id="brand-reveal" className="relative w-full bg-black border-t border-neutral-900 overflow-hidden">
      {/* Background Ambient Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-blue-600/10 blur-[140px] pointer-events-none rounded-full" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-indigo-600/5 blur-[120px] pointer-events-none rounded-full" />

      {/* Part 1: Brand Hero Typography & Manifesto */}
      <div className="max-w-6xl mx-auto relative z-10 pt-32 md:pt-44 pb-20 px-6 md:px-12">
        {/* Brand Tagline */}
        <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-cyan-400 mb-6">
          <span className="w-8 h-px bg-cyan-500/50" />
          <span>Official Atelier Debut</span>
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
        </div>

        {/* Company Name & Manifesto - Wide Editorial Typography */}
        <div className="w-full">
          <h2 className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight text-white uppercase leading-[0.95]">
            AEROX CORSE
          </h2>
          <p className="font-display text-xl sm:text-2xl md:text-3xl text-neutral-400 font-medium tracking-wide mt-3 max-w-4xl">
            HYPER-VELOCITY CRANIAL ARCHITECTURE
          </p>
        </div>

        {/* Scrubbed Kinetic Word Illumination */}
        <div className="mt-10 max-w-3xl">
          <ScrubbedText
            text="Born on the high-banked circuits of Modena and perfected in the acoustic wind tunnels of Stuttgart. AEROX CORSE was conceived with one relentless purpose: to eradicate the boundary between human physiology and extreme velocity through uncompromising composite engineering."
            className="text-lg sm:text-xl md:text-2xl font-light"
            highlightWords={["Modena", "Stuttgart", "AEROX", "CORSE", "uncompromising"]}
          />
        </div>

        {/* High-Contrast Dual CTAs */}
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <a
            href="#contact"
            className="group px-8 py-4 rounded-full bg-white text-black font-semibold text-sm tracking-wide transition-all duration-300 hover:bg-neutral-200 hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] flex items-center gap-2"
          >
            <span>BESPOKE COMMISSION</span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <a
            href="#helmet-explosion"
            className="px-8 py-4 rounded-full glass-panel border border-white/15 text-white font-medium text-sm tracking-wide transition-all duration-300 hover:border-white/30 hover:bg-white/10 flex items-center gap-2"
          >
            <span>VIEW INSIDE DECONSTRUCTION</span>
            <ArrowDown className="w-4 h-4 text-cyan-400" />
          </a>
        </div>
      </div>

      {/* Part 2: Pinned Horizontal Glassmorphism Specification Showcase (GSAP ScrollTrigger + Lenis) */}
      <HorizontalSpecShowcase />

      {/* Part 3: Cinematic Chapter Transition Invitation into Deconstruction */}
      <div className="max-w-6xl mx-auto relative z-10 py-28 px-6 md:px-12 text-center flex flex-col items-center justify-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel border border-cyan-400/30 text-cyan-400 font-mono text-xs uppercase tracking-widest mb-3">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
          <span>Chapter II // Internal Deconstruction</span>
        </div>
        <h3 className="font-display text-3xl sm:text-4xl md:text-5xl font-black text-white uppercase tracking-tight">
          Want to view helmet from inside?
        </h3>
        <p className="mt-3 text-sm md:text-base text-neutral-400 font-sans max-w-xl leading-relaxed">
          Scroll down to watch the monocoque explode apart in zero-gravity space, reveal its internal anatomy, and magnetically converge back together.
        </p>
        <div className="mt-6 flex flex-col items-center gap-1.5 text-neutral-500 font-mono text-xs">
          <span className="text-cyan-400 font-semibold tracking-wider">SCROLL TO COMMENCE DECONSTRUCTION</span>
          <div className="w-5 h-9 rounded-full border border-neutral-700 flex items-start justify-center p-1">
            <div className="w-1.5 h-2 bg-cyan-400 rounded-full animate-bounce" />
          </div>
        </div>
      </div>
    </section>
  );
}
