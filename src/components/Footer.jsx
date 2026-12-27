import React from 'react';
import { Shield, ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative w-full bg-black py-20 px-6 md:px-12 border-t border-neutral-900 overflow-hidden font-sans">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-neutral-900">
          {/* Brand & Manifesto Column (5 cols) */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white">
                <Shield className="w-4 h-4 text-white" />
              </div>
              <span className="font-display font-black text-xl text-white tracking-wider">
                AEROX CORSE
              </span>
            </div>
            <p className="text-xs text-neutral-400 font-sans leading-relaxed max-w-sm">
              Hyper-velocity cranial architecture engineered in Modena and Stuttgart. Zero compromises on composite purity, aerodynamic stability, and human protection.
            </p>
          </div>

          {/* Concept project notice (4 cols) */}
          <div className="md:col-span-4 space-y-3">
            <div className="font-mono text-xs text-white uppercase tracking-wider">
              CONCEPT PROJECT
            </div>
            <p className="text-xs text-neutral-300 font-sans leading-relaxed max-w-xs">
              AEROX CORSE is a fictional brand. The products, people and figures on this site are invented, and nothing is for sale.
            </p>
          </div>

          {/* Quick Links Column (3 cols) */}
          <div className="md:col-span-3 space-y-3 font-mono text-xs">
            <div className="text-white uppercase tracking-wider">
              NAVIGATION
            </div>
            <ul className="space-y-2 text-neutral-400">
              <li><a href="#helmet-experience" className="hover:text-white transition-colors">360° Machine</a></li>
              <li><a href="#brand-reveal" className="hover:text-white transition-colors">Specifications</a></li>
              <li><a href="#journey" className="hover:text-white transition-colors">Our Journey</a></li>
              <li><a href="#founder" className="hover:text-white transition-colors">Founder's Words</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Ateliers</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Back To Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-neutral-500">
          <div>
            © {new Date().getFullYear()} Om Kasar. AEROX CORSE is a fictional brand.
          </div>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer group"
          >
            <span>RETURN TO APEX</span>
            <div className="w-6 h-6 rounded-full border border-neutral-700 flex items-center justify-center group-hover:border-white transition-colors">
              <ArrowUp className="w-3 h-3 text-neutral-400 group-hover:text-white transition-colors" />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
}
