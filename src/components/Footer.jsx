import React, { useState } from 'react';
import { Shield, ArrowUp, CheckCircle, Search } from 'lucide-react';

export default function Footer() {
  const [serialInput, setSerialInput] = useState('');
  const [lookupResult, setLookupResult] = useState(null);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSerialLookup = (e) => {
    e.preventDefault();
    if (!serialInput.trim()) return;
    setLookupResult({
      serial: serialInput.toUpperCase(),
      status: "AUTHENTIC MONOCOQUE",
      batch: "AUTOCLAVE RUN 24-B",
      inspectionDate: "MODENA QC PASSED"
    });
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
            <div className="font-mono text-[11px] text-neutral-500">
              ECE 22.06 • FIM FRHPhe-01 • SNELL M2025 • DOT FMVSS 218
            </div>
          </div>

          {/* Serial Registry Lookup Widget (4 cols) */}
          <div className="md:col-span-4 space-y-3">
            <div className="font-mono text-xs text-white uppercase tracking-wider">
              VERIFY SERIAL NUMBER
            </div>
            <p className="text-xs text-neutral-400 font-sans">
              Enter your hand-engraved helmet monocoque serial to confirm authentic Modena autoclave pedigree.
            </p>
            <form onSubmit={handleSerialLookup} className="flex gap-2">
              <input
                type="text"
                placeholder="e.g. AX-2026-084"
                value={serialInput}
                onChange={(e) => setSerialInput(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl bg-neutral-900 border border-white/10 text-white font-mono text-xs focus:outline-none focus:border-blue-500"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/10 text-white text-xs font-mono transition-colors cursor-pointer"
              >
                <Search className="w-3.5 h-3.5" />
              </button>
            </form>
            {lookupResult && (
              <div className="p-3 rounded-xl bg-blue-950/40 border border-blue-500/30 font-mono text-[11px] space-y-1">
                <div className="text-blue-400 flex items-center gap-1.5 font-bold">
                  <CheckCircle className="w-3 h-3 text-blue-400" />
                  {lookupResult.status}
                </div>
                <div className="text-neutral-300">SERIAL: {lookupResult.serial}</div>
                <div className="text-neutral-400">{lookupResult.inspectionDate}</div>
              </div>
            )}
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
              <li><a href="#contact" className="hover:text-white transition-colors">Official Information</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Back To Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-neutral-500">
          <div>
            © {new Date().getFullYear()} AEROX CORSE S.r.l. All rights reserved. Modena, Italy.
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
