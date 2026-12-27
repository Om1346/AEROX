import React from 'react';
import { ArrowUpRight, Building2, Clock, Globe, MapPin, Sparkles } from 'lucide-react';

const ATELIERS = [
  {
    city: "Modena, Italy",
    role: "Global Headquarters & Composite Skunkworks"
  },
  {
    city: "Stuttgart, Germany",
    role: "Aerodynamic Wind Tunnel & CFD Facility"
  },
  {
    city: "Tokyo, Japan",
    role: "Toric Optics & Nanocoating Atelier"
  },
  {
    city: "Irvine, USA",
    role: "North American Racing & Concierge Support"
  }
];

export default function OfficialInfoAndContact() {
  return (
    <section id="contact" className="relative w-full bg-black py-32 md:py-48 px-6 md:px-12 overflow-hidden border-t border-neutral-900">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-blue-600/5 blur-[160px] pointer-events-none rounded-full" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-indigo-500/5 blur-[140px] pointer-events-none rounded-full" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Pill */}
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-neutral-400 mb-6">
          <Building2 className="w-3.5 h-3.5 text-blue-400" />
          <span>Atelier Network</span>
        </div>

        {/* Section Heading - Wide & Editorial */}
        <div className="w-full">
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white uppercase tracking-tight leading-[0.95]">
            INSIDE THE ATELIER NETWORK
          </h2>
          <p className="mt-4 text-base sm:text-lg text-neutral-400 font-sans max-w-3xl leading-relaxed">
            Four ateliers for composites, aerodynamics, optics and racing support.
          </p>
        </div>

        {/* Main Grid: ateliers on the left, concept project note on the right */}
        <div className="mt-20 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column: brand profile & ateliers (6 cols) */}
          <div className="lg:col-span-6 space-y-12">
            {/* Brand Profile */}
            <div className="glass-panel p-8 rounded-3xl border border-white/10 space-y-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <div className="font-display text-xl font-bold text-white tracking-wide">
                    AEROX CORSE
                  </div>
                </div>
                <div className="px-3 py-1 rounded bg-white/5 border border-white/10 font-mono text-[10px] text-blue-400">
                  EST. 2018
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-mono text-xs text-neutral-300">
                <div className="space-y-1">
                  <div className="text-neutral-500 uppercase tracking-wider text-[10px]">Atelier Hours</div>
                  <div className="text-white flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-blue-400" />
                    Mon - Fri: 08:00 - 19:00 CET
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="text-neutral-500 uppercase tracking-wider text-[10px]">Trackside Dispatch</div>
                  <div className="text-emerald-400 flex items-center gap-1.5">
                    <Globe className="w-3.5 h-3.5 text-emerald-400" />
                    24/7 Race Weekend Telemetry
                  </div>
                </div>
              </div>
            </div>

            {/* Global Ateliers List */}
            <div>
              <h3 className="font-display text-lg font-bold text-white tracking-wide mb-4 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-blue-400" />
                GLOBAL ATELIER LOCATIONS
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {ATELIERS.map((atelier) => (
                  <div
                    key={atelier.city}
                    className="glass-panel p-5 rounded-2xl border border-white/10 hover:border-white/20 transition-all duration-300"
                  >
                    <div className="font-display text-sm font-bold text-white">
                      {atelier.city}
                    </div>
                    <div className="font-mono text-[10px] text-blue-400 mt-0.5 uppercase tracking-wider">
                      {atelier.role}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: concept project note (6 cols) */}
          <div className="lg:col-span-6">
            <div className="glass-panel-glow p-8 md:p-10 rounded-3xl border border-white/15 relative overflow-hidden">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-blue-400 mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Concept Project</span>
              </div>
              <h3 className="font-display text-2xl md:text-3xl font-bold text-white tracking-tight">
                DESIGNED AND BUILT BY OM KASAR
              </h3>
              <p className="mt-2 text-sm text-neutral-300 font-sans leading-relaxed">
                AEROX CORSE is a fictional helmet brand, made to explore a bold product launch. Nothing on this site is for sale.
              </p>
              <a
                href="https://wa.me/917385112190"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 w-full py-4 rounded-xl bg-white text-black font-semibold text-sm tracking-wide transition-all duration-300 hover:bg-neutral-200 hover:shadow-[0_0_25px_rgba(255,255,255,0.4)] flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Want a site like this?</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
