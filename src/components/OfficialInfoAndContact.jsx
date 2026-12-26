import React, { useState } from 'react';
import { 
  Building2, 
  Mail, 
  Phone, 
  MapPin, 
  ShieldCheck, 
  FileText, 
  Send, 
  CheckCircle, 
  Globe, 
  Clock, 
  Sparkles 
} from 'lucide-react';

const ATELIERS = [
  {
    city: "Modena, Italy",
    role: "Global Headquarters & Composite Skunkworks",
    address: "Via dell'Aerodinamica 14, 41121 Modena",
    phone: "+39 (059) 829-4100"
  },
  {
    city: "Stuttgart, Germany",
    role: "Aerodynamic Wind Tunnel & CFD Facility",
    address: "Porscheplatz 4, 70435 Stuttgart",
    phone: "+49 (711) 911-3800"
  },
  {
    city: "Tokyo, Japan",
    role: "Toric Optics & Nanocoating Atelier",
    address: "6-Chome Ginza, Chuo City, Tokyo 104-0061",
    phone: "+81 (3) 5565-9200"
  },
  {
    city: "Irvine, USA",
    role: "North American Racing & Concierge Support",
    address: "19800 MacArthur Blvd, Irvine, CA 92612",
    phone: "+1 (949) 724-8800"
  }
];

const CERTIFICATIONS = [
  {
    code: "ECE 22.06",
    agency: "European Union Safety Authority",
    detail: "Exceeds 2026 multi-angle rotational oblique energy dissipation standards."
  },
  {
    code: "FIM FRHPhe-01",
    agency: "Fédération Internationale de Motocyclisme",
    detail: "Official homologation for MotoGP, Moto2, and WorldSBK competitive racing."
  },
  {
    code: "SNELL M2025",
    agency: "Snell Memorial Foundation",
    detail: "Highest tier velocity hemisphere anvil penetration resistance rating."
  },
  {
    code: "DOT FMVSS 218",
    agency: "United States Dept. of Transportation",
    detail: "Certified federal motor vehicle compliance across all 50 states."
  }
];

export default function OfficialInfoAndContact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    discipline: 'Track Day & Privateer',
    size: 'Medium (57-58cm)',
    finish: 'Raw Matte Carbon',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 900);
  };

  return (
    <section id="contact" className="relative w-full bg-black py-32 md:py-48 px-6 md:px-12 overflow-hidden border-t border-neutral-900">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-blue-600/5 blur-[160px] pointer-events-none rounded-full" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-indigo-500/5 blur-[140px] pointer-events-none rounded-full" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Pill */}
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-neutral-400 mb-6">
          <Building2 className="w-3.5 h-3.5 text-blue-400" />
          <span>Official Corporate Registry & Atelier Network</span>
        </div>

        {/* Section Heading - Wide & Editorial */}
        <div className="w-full">
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white uppercase tracking-tight leading-[0.95]">
            OFFICIAL INFORMATION & BESPOKE INQUIRIES
          </h2>
          <p className="mt-4 text-base sm:text-lg text-neutral-400 font-sans max-w-3xl leading-relaxed">
            Registered corporate domicile, global wind tunnel testing laboratories, racing safety homologations, and direct concierge for bespoke commissions.
          </p>
        </div>

        {/* Main Grid: Official Information on Left, Contact/Commission Form on Right */}
        <div className="mt-20 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column: Official Corporate Info & Ateliers (6 cols) */}
          <div className="lg:col-span-6 space-y-12">
            {/* Registered Company Profile */}
            <div className="glass-panel p-8 rounded-3xl border border-white/10 space-y-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <div className="font-display text-xl font-bold text-white tracking-wide">
                    AEROX CORSE S.r.l.
                  </div>
                  <div className="font-mono text-xs text-neutral-400 mt-0.5">
                    Corporate ID: IT-MO 09482180362 | REA: MO-419208
                  </div>
                </div>
                <div className="px-3 py-1 rounded bg-white/5 border border-white/10 font-mono text-[10px] text-blue-400">
                  EST. 2018
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-mono text-xs text-neutral-300">
                <div className="space-y-1">
                  <div className="text-neutral-500 uppercase tracking-wider text-[10px]">Direct Concierge</div>
                  <div className="text-white flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-blue-400" />
                    +39 (059) 829-4100
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="text-neutral-500 uppercase tracking-wider text-[10px]">Encrypted Dispatch</div>
                  <div className="text-white flex items-center gap-1.5 truncate">
                    <Mail className="w-3.5 h-3.5 text-blue-400" />
                    concierge@aeroxcorse.com
                  </div>
                </div>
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
                    <div className="font-sans text-xs text-neutral-400 mt-2 leading-snug">
                      {atelier.address}
                    </div>
                    <div className="font-mono text-xs text-neutral-300 mt-2">
                      {atelier.phone}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Official Safety Homologations */}
            <div>
              <h3 className="font-display text-lg font-bold text-white tracking-wide mb-4 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-blue-400" />
                OFFICIAL HOMOLOGATIONS & COMPLIANCE
              </h3>
              <div className="space-y-3">
                {CERTIFICATIONS.map((cert) => (
                  <div
                    key={cert.code}
                    className="glass-panel px-5 py-3.5 rounded-2xl border border-white/10 flex items-start justify-between gap-4"
                  >
                    <div>
                      <div className="font-mono text-xs font-bold text-white">
                        {cert.code} <span className="font-normal text-neutral-400">— {cert.agency}</span>
                      </div>
                      <div className="text-xs text-neutral-400 mt-1 font-sans">
                        {cert.detail}
                      </div>
                    </div>
                    <span className="shrink-0 px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-mono text-[10px]">
                      HOMOLOGATED
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Bespoke Contact Form (6 cols) */}
          <div className="lg:col-span-6">
            <div className="glass-panel-glow p-8 md:p-10 rounded-3xl border border-white/15 relative overflow-hidden">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-blue-400 mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Bespoke Commission Portal</span>
              </div>
              <h3 className="font-display text-2xl md:text-3xl font-bold text-white tracking-tight">
                INITIATE DIRECT INQUIRY
              </h3>
              <p className="mt-2 text-xs md:text-sm text-neutral-400 font-sans leading-relaxed">
                Connect with our Modena engineering concierge for bespoke anatomical scanning, custom livery commissions, or official racing inquiries.
              </p>

              {submitted ? (
                <div className="mt-8 p-8 rounded-2xl bg-emerald-950/30 border border-emerald-500/30 text-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto">
                    <CheckCircle className="w-8 h-8" />
                  </div>
                  <h4 className="font-display text-xl font-bold text-white">
                    INQUIRY TRANSMITTED
                  </h4>
                  <p className="text-xs text-neutral-300 font-sans leading-relaxed max-w-sm mx-auto">
                    Your bespoke commission dossier has been routed to our Modena Chief Concierge. A dedicated engineering liaison will contact you within 24 hours.
                  </p>
                  <div className="pt-2 font-mono text-xs text-blue-400">
                    DOSSIER ID: AEROX-2026-{Math.floor(100000 + Math.random() * 900000)}
                  </div>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-4 px-6 py-2 rounded-full glass-panel border border-white/20 text-xs font-mono text-neutral-300 hover:text-white hover:border-white/40 transition-colors"
                  >
                    TRANSMIT ANOTHER INQUIRY
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                  {/* Name & Email Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-mono text-[11px] text-neutral-400 uppercase tracking-wider mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Marc Rossi"
                        className="w-full px-4 py-3 rounded-xl bg-black/60 border border-white/10 text-white font-sans text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors placeholder:text-neutral-600"
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-[11px] text-neutral-400 uppercase tracking-wider mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="pilot@domain.com"
                        className="w-full px-4 py-3 rounded-xl bg-black/60 border border-white/10 text-white font-sans text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors placeholder:text-neutral-600"
                      />
                    </div>
                  </div>

                  {/* Discipline & Size Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-mono text-[11px] text-neutral-400 uppercase tracking-wider mb-2">
                        Riding Discipline
                      </label>
                      <select
                        value={formData.discipline}
                        onChange={(e) => setFormData({ ...formData, discipline: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-black/80 border border-white/10 text-white font-sans text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors cursor-pointer"
                      >
                        <option value="Track Day & Privateer">Track Day & Privateer</option>
                        <option value="MotoGP / WorldSBK Entry">MotoGP / WorldSBK Entry</option>
                        <option value="Road & Alpine Hyper-Sport">Road & Alpine Hyper-Sport</option>
                        <option value="Private Collector">Private Collector</option>
                      </select>
                    </div>
                    <div>
                      <label className="block font-mono text-[11px] text-neutral-400 uppercase tracking-wider mb-2">
                        Shell Size Preference
                      </label>
                      <select
                        value={formData.size}
                        onChange={(e) => setFormData({ ...formData, size: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-black/80 border border-white/10 text-white font-sans text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors cursor-pointer"
                      >
                        <option value="Small (55-56cm)">Small (55-56cm)</option>
                        <option value="Medium (57-58cm)">Medium (57-58cm)</option>
                        <option value="Large (59-60cm)">Large (59-60cm)</option>
                        <option value="XL (61-62cm)">XL (61-62cm)</option>
                        <option value="Custom 3D Cranial Scan">Custom 3D Cranial Scan</option>
                      </select>
                    </div>
                  </div>

                  {/* Shell Finish Selection */}
                  <div>
                    <label className="block font-mono text-[11px] text-neutral-400 uppercase tracking-wider mb-2">
                      Preferred Carbon Weave Finish
                    </label>
                    <select
                      value={formData.finish}
                      onChange={(e) => setFormData({ ...formData, finish: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-black/80 border border-white/10 text-white font-sans text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors cursor-pointer"
                    >
                      <option value="Raw Matte 3K Toray Carbon">Raw Matte 3K Toray Carbon</option>
                      <option value="Ultra-Gloss Twill Weave with Ceramic Clear">Ultra-Gloss Twill Weave with Ceramic Clear</option>
                      <option value="Forged Carbon with Gold Leaf Infusion">Forged Carbon with Gold Leaf Infusion</option>
                      <option value="Stealth Obsidian Blackout">Stealth Obsidian Blackout</option>
                    </select>
                  </div>

                  {/* Message / Specifications */}
                  <div>
                    <label className="block font-mono text-[11px] text-neutral-400 uppercase tracking-wider mb-2">
                      Special Requirements or Livery Brief
                    </label>
                    <textarea
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Specify racing livery requests, circuit preferences, or custom visor tinting requirements..."
                      className="w-full px-4 py-3 rounded-xl bg-black/60 border border-white/10 text-white font-sans text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors placeholder:text-neutral-600 resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 rounded-xl bg-white text-black font-semibold text-sm tracking-wide transition-all duration-300 hover:bg-neutral-200 hover:shadow-[0_0_25px_rgba(255,255,255,0.4)] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2 font-mono text-xs">
                        <span className="w-3 h-3 rounded-full border-2 border-black border-t-transparent animate-spin" />
                        ENCRYPTING & TRANSMITTING...
                      </span>
                    ) : (
                      <>
                        <span>TRANSMIT COMMISSION DOSSIER</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>

                  <div className="text-center font-mono text-[10px] text-neutral-500">
                    Encrypted with 256-bit TLS • Direct transmission to Modena engineering office
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
