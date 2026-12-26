import React, { useEffect, useRef, useState } from 'react';
import { animate, stagger } from 'animejs';
import { Layers, Shield, Cpu, Wind, CheckCircle2 } from 'lucide-react';

const LAYERS = [
  {
    id: 'shell',
    name: 'Layer 01 // Autoclave Pre-Preg Carbon Monocoque',
    material: 'Toray T1100 3K Twill + Ballistic Aramid',
    spec: '0.85mm Wall Thickness • 7,050 MPa Tensile',
    color: '#00e5ff',
    icon: Shield,
    desc: 'Cured at 7 bars of pressure in zero-void autoclaves. Direct impact dispersal across the outer cranial shell.'
  },
  {
    id: 'core',
    name: 'Layer 02 // Multi-Density Progressive EPS Liner',
    material: '5-Zone Dual-Density Expanded Polystyrene',
    spec: '45-75 g/L Density Gradient • ECE 22.06 Pass',
    color: '#3b82f6',
    icon: Layers,
    desc: 'Custom CNC-milled deceleration zones absorb rotational and linear kinetic energy before reaching cervical spine.'
  },
  {
    id: 'venturi',
    name: 'Layer 03 // Negative-Pressure Venturi Airway',
    material: 'Precision Sculpted Fluid-Dynamic Channels',
    spec: '18 Liters/Sec Air Extraction at 200 km/h',
    color: '#6366f1',
    icon: Wind,
    desc: 'Vacuum-scavenges boundary layer heat and humidity without creating internal turbulence or whistle noise.'
  },
  {
    id: 'visor',
    name: 'Layer 04 // Optical Class 1 Toric Visor Matrix',
    material: '3.2mm Optical Polycarbonate + Pinlock 120',
    spec: 'Zero Peripheral Refraction • Anti-Scratch Nanocoat',
    color: '#a855f7',
    icon: Cpu,
    desc: 'Variable thickness injection molding guarantees absolute clarity across 190 degrees of track vision.'
  }
];

export default function BlueprintExplodedLayers() {
  const containerRef = useRef(null);
  const svgRef = useRef(null);
  const [activeLayer, setActiveLayer] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            setHasAnimated(true);

            const paths = svgRef.current?.querySelectorAll('.blueprint-path');
            if (paths && paths.length > 0) {
              // Anime.js v4 SVG Path Stroke Animation
              animate(paths, {
                strokeDashoffset: [900, 0],
                ease: 'outQuad',
                duration: 1800,
                delay: stagger(150),
              });
            }

            const nodes = svgRef.current?.querySelectorAll('.blueprint-node');
            if (nodes && nodes.length > 0) {
              animate(nodes, {
                scale: [0, 1],
                opacity: [0, 1],
                ease: 'outElastic(1, .6)',
                duration: 1200,
                delay: stagger(100, { start: 600 }),
              });
            }
          }
        });
      },
      { threshold: 0.3 }
    );

    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [hasAnimated]);

  // Anime.js trigger on layer switch
  const handleSelectLayer = (idx) => {
    setActiveLayer(idx);
    const targetPath = svgRef.current?.querySelector(`.blueprint-layer-${idx}`);
    if (targetPath) {
      animate(targetPath, {
        strokeWidth: [1.5, 3.5, 2],
        opacity: [0.6, 1],
        ease: 'outQuad',
        duration: 500,
      });
    }
  };

  const current = LAYERS[activeLayer];

  return (
    <div ref={containerRef} className="mt-28 w-full glass-panel-glow rounded-3xl p-8 md:p-12 border border-white/15 relative overflow-hidden">
      {/* Background ambient grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:3rem_3rem] pointer-events-none" />

      {/* Header */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <span className="font-mono text-xs text-cyan-400 uppercase tracking-widest flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
            Anime.js Interactive Wireframe Engine
          </span>
          <h3 className="font-display text-2xl md:text-3xl font-black text-white uppercase tracking-tight mt-1">
            EXPLODED MONOCOQUE BLUEPRINT
          </h3>
        </div>
        <div className="flex items-center gap-2">
          {LAYERS.map((layer, idx) => (
            <button
              key={layer.id}
              onClick={() => handleSelectLayer(idx)}
              className={`px-3 py-1.5 rounded-xl font-mono text-xs transition-all duration-300 cursor-pointer ${
                activeLayer === idx
                  ? 'bg-cyan-500/20 border border-cyan-400/80 text-cyan-300 shadow-[0_0_15px_rgba(0,229,255,0.3)]'
                  : 'bg-white/5 border border-white/10 text-neutral-400 hover:text-white'
              }`}
            >
              0{idx + 1}
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid: Interactive Vector Blueprint + Active Layer Dossier */}
      <div className="relative z-10 mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Column: Interactive Vector Blueprint (7 cols) */}
        <div className="lg:col-span-7 bg-neutral-950/80 rounded-2xl border border-white/10 p-6 relative overflow-hidden flex items-center justify-center">
          <svg
            ref={svgRef}
            viewBox="0 0 600 380"
            className="w-full h-auto max-h-[380px] drop-shadow-[0_0_20px_rgba(0,229,255,0.15)]"
          >
            {/* Coordinate Grid Guides */}
            <line x1="40" y1="190" x2="560" y2="190" stroke="rgba(255,255,255,0.08)" strokeDasharray="4 4" />
            <line x1="300" y1="30" x2="300" y2="350" stroke="rgba(255,255,255,0.08)" strokeDasharray="4 4" />
            <circle cx="300" cy="190" r="140" fill="none" stroke="rgba(255,255,255,0.05)" />

            {/* Layer 01: Outer Carbon Shell Outline */}
            <path
              className={`blueprint-path blueprint-layer-0 ${activeLayer === 0 ? 'stroke-cyan-400' : 'stroke-neutral-600'}`}
              d="M 160 270 C 130 200, 150 110, 240 70 C 330 30, 430 60, 480 130 C 510 180, 500 240, 440 270 C 380 300, 210 320, 160 270 Z"
              fill="none"
              strokeDasharray="900"
              strokeDashoffset="900"
              strokeWidth="2"
            />

            {/* Layer 02: Multi-Density EPS Core */}
            <path
              className={`blueprint-path blueprint-layer-1 ${activeLayer === 1 ? 'stroke-blue-400' : 'stroke-neutral-700'}`}
              d="M 180 250 C 155 190, 175 125, 250 90 C 325 55, 410 80, 450 140 C 475 180, 465 230, 415 250 C 365 270, 220 290, 180 250 Z"
              fill="none"
              strokeDasharray="900"
              strokeDashoffset="900"
              strokeWidth="1.8"
            />

            {/* Layer 03: Venturi Airflow Channels */}
            <path
              className={`blueprint-path blueprint-layer-2 ${activeLayer === 2 ? 'stroke-indigo-400' : 'stroke-neutral-800'}`}
              d="M 230 110 Q 300 130 380 110 M 210 160 Q 300 180 410 160 M 240 220 Q 320 230 390 220"
              fill="none"
              strokeDasharray="900"
              strokeDashoffset="900"
              strokeWidth="2.5"
            />

            {/* Layer 04: Class 1 Toric Visor Aperture */}
            <path
              className={`blueprint-path blueprint-layer-3 ${activeLayer === 3 ? 'stroke-purple-400' : 'stroke-neutral-700'}`}
              d="M 240 140 C 260 130, 370 130, 440 150 C 460 200, 430 230, 390 240 C 330 250, 260 230, 240 180 Z"
              fill="rgba(0, 229, 255, 0.03)"
              strokeDasharray="900"
              strokeDashoffset="900"
              strokeWidth="2"
            />

            {/* Technical Node Callouts */}
            <g className="blueprint-node">
              <circle cx="240" cy="70" r="4" fill="#00e5ff" />
              <line x1="240" y1="70" x2="200" y2="40" stroke="#00e5ff" strokeWidth="1" />
              <text x="110" y="35" fill="#00e5ff" fontSize="10" fontFamily="monospace">AERO APEX // T1100</text>
            </g>

            <g className="blueprint-node">
              <circle cx="480" cy="130" r="4" fill="#3b82f6" />
              <line x1="480" y1="130" x2="520" y2="100" stroke="#3b82f6" strokeWidth="1" />
              <text x="440" y="95" fill="#3b82f6" fontSize="10" fontFamily="monospace">VENTURI EXTRACTION</text>
            </g>

            <g className="blueprint-node">
              <circle cx="440" cy="150" r="4" fill="#a855f7" />
              <line x1="440" y1="150" x2="490" y2="200" stroke="#a855f7" strokeWidth="1" />
              <text x="440" y="215" fill="#a855f7" fontSize="10" fontFamily="monospace">TORIC OPTIC 190°</text>
            </g>
          </svg>
        </div>

        {/* Right Column: Layer Spec Dossier (5 cols) */}
        <div className="lg:col-span-5 space-y-5">
          <div className="p-6 rounded-2xl bg-neutral-900/60 border border-white/10 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center text-cyan-400">
                <current.icon className="w-5 h-5" />
              </div>
              <div>
                <div className="font-mono text-xs font-semibold text-white">
                  {current.name}
                </div>
                <div className="font-mono text-[11px] text-cyan-400">
                  {current.material}
                </div>
              </div>
            </div>

            <p className="text-xs text-neutral-300 font-sans leading-relaxed">
              {current.desc}
            </p>

            <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs font-mono">
              <span className="text-neutral-400">CRITICAL SPEC:</span>
              <span className="text-white font-bold">{current.spec}</span>
            </div>
          </div>

          {/* Quick Layer Switchers */}
          <div className="grid grid-cols-2 gap-2.5">
            {LAYERS.map((l, i) => (
              <button
                key={l.id}
                onClick={() => handleSelectLayer(i)}
                className={`p-3 rounded-xl border text-left transition-all duration-200 cursor-pointer ${
                  activeLayer === i
                    ? 'bg-white/10 border-cyan-400/60 text-white'
                    : 'bg-black/40 border-white/5 text-neutral-400 hover:text-white hover:border-white/20'
                }`}
              >
                <div className="font-mono text-[10px] uppercase text-cyan-400">
                  STAGE 0{i + 1}
                </div>
                <div className="font-sans text-xs font-medium truncate mt-0.5">
                  {l.name.split('//')[1]}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
