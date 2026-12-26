import React from 'react';
import { Quote, Award, Check } from 'lucide-react';
import ScrubbedText from './ScrubbedText';
import AcousticWaveformVisualizer from './AcousticWaveformVisualizer';

export default function OwnerWords() {
  return (
    <section id="founder" className="relative w-full bg-black py-32 md:py-48 px-6 md:px-12 overflow-hidden border-t border-neutral-900">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/4 w-[600px] h-[600px] bg-blue-600/5 blur-[160px] pointer-events-none rounded-full" />
      <div className="absolute bottom-10 right-1/4 w-[500px] h-[500px] bg-cyan-500/5 blur-[140px] pointer-events-none rounded-full" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Pill */}
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-neutral-400 mb-6">
          <Quote className="w-3.5 h-3.5 text-cyan-400" />
          <span>Founder's Manifesto</span>
        </div>

        {/* Section Heading - Wide & Editorial */}
        <div className="w-full">
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-black text-white uppercase tracking-tight">
            WORDS FROM THE FOUNDER
          </h2>
          <p className="font-mono text-sm sm:text-base text-cyan-400 mt-2 uppercase tracking-wider">
            Valentin Vance — Founder & Chief Aerodynamicist
          </p>
        </div>

        {/* Main Content Grid: Quote & Founder Visual Card */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Founder's Words (7 cols) */}
          <div className="lg:col-span-7 space-y-8">
            <div className="relative">
              <Quote className="absolute -top-6 -left-6 w-16 h-16 text-white/5 pointer-events-none" />
              {/* Scrubbed kinetic quote */}
              <ScrubbedText
                text="A helmet is not an accessory. It is the solitary barrier between human vulnerability and the unforgiving velocity of the tarmac."
                className="font-display text-2xl sm:text-3xl md:text-4xl font-medium leading-snug tracking-tight"
                highlightWords={["solitary", "barrier", "unforgiving", "velocity", "tarmac"]}
              />
            </div>

            <div className="space-y-6 text-base sm:text-lg text-neutral-300 font-sans leading-relaxed">
              <p>
                When we founded AEROX, we rejected every off-the-shelf catalog mold in Europe. We did not set out to engineer a product that merely passes a test laboratory checklist; we set out to build cranial armor that disappears from your consciousness the instant you tuck behind the windscreen.
              </p>
              <p>
                At 300 kilometers per hour, aerodynamic drag creates violent turbulent buffeting against your cervical spine. That fatigue costs you milliseconds in reaction time. By sculpting our monocoque with dual venturi scavengers and zero-void carbon filament, we eradicated the buffeting entirely.
              </p>
            </div>

            {/* Live Helmholtz Acoustic Waveform Visualizer */}
            <AcousticWaveformVisualizer />

            {/* Founder Signature & Seal */}
            <div className="pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-6">
              <div>
                <div className="text-neutral-300 font-serif italic text-3xl tracking-wider select-none font-light py-2">
                  Valentin Vance
                </div>
                <div className="font-mono text-xs text-neutral-500 uppercase tracking-widest">
                  Founder & Master Aerodynamicist
                </div>
              </div>

              {/* Founder Hand-Inspection Seal Badge */}
              <div className="glass-panel px-4 py-3 rounded-2xl border border-white/10 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center text-cyan-400">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-mono text-[11px] text-white font-semibold">
                    MODENA AUTOCLAVE NO. 01
                  </div>
                  <div className="font-mono text-[10px] text-neutral-400">
                    Personally Certified & Serialized
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Founder & Engineering Card (5 cols) */}
          <div className="lg:col-span-5">
            <div className="glass-panel-glow p-8 md:p-10 rounded-3xl border border-white/15 relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-600/10 via-transparent to-blue-500/10 pointer-events-none" />

              {/* Founder Monogram Frame */}
              <div className="relative z-10 w-full aspect-[4/3] rounded-2xl bg-neutral-900 border border-white/10 overflow-hidden flex flex-col items-center justify-center p-6 text-center shadow-inner">
                <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-neutral-800 to-neutral-700 border-2 border-white/20 flex items-center justify-center text-3xl font-display font-black text-white shadow-2xl mb-4">
                  VV
                </div>
                <div className="font-display text-lg font-bold text-white tracking-wide">
                  VALENTIN VANCE
                </div>
                <div className="font-mono text-xs text-cyan-400 tracking-wider uppercase mt-1">
                  Aerospace Engineering // PhD Fluid Dynamics
                </div>
                <div className="mt-4 flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] font-mono text-neutral-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  Active Trackside Testing 2026
                </div>
              </div>

              {/* Three Founder Pillars */}
              <div className="relative z-10 mt-8 space-y-3 font-mono text-xs">
                <div className="flex items-center gap-3 text-neutral-300">
                  <Check className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>Zero compromises on structural autoclave density</span>
                </div>
                <div className="flex items-center gap-3 text-neutral-300">
                  <Check className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>Real-world validated at speeds exceeding 210 mph</span>
                </div>
                <div className="flex items-center gap-3 text-neutral-300">
                  <Check className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>Direct anatomical custom fit for every owner</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
