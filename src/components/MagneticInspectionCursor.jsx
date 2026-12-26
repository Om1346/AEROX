import React, { useEffect, useRef, useState } from 'react';

export default function MagneticInspectionCursor() {
  const [enabled, setEnabled] = useState(false);
  const [coords, setCoords] = useState({ x: -100, y: -100 });
  const [mode, setMode] = useState('default'); // 'default' | 'pointer' | 'reticle'
  const [reticleCoords, setReticleCoords] = useState({ x: 0, y: 0 });

  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const mousePos = useRef({ x: -100, y: -100 });
  const ringPos = useRef({ x: -100, y: -100 });
  const animFrameId = useRef(null);

  useEffect(() => {
    // Only enable on non-touch devices
    if (window.matchMedia('(pointer: coarse)').matches) {
      return;
    }
    setEnabled(true);

    const handleMouseMove = (e) => {
      mousePos.current = { x: e.clientX, y: e.clientY };

      // Check if mouse is over interactive element
      const target = e.target;
      const isClickable = target.closest('a, button, input, select, textarea, [role="button"], .cursor-pointer');
      const isHelmetArea = target.closest('#helmet-experience');

      if (isClickable) {
        setMode('pointer');
      } else if (isHelmetArea) {
        setMode('reticle');
        // calculate normalized coordinate inside helmet container
        const rect = isHelmetArea.getBoundingClientRect();
        setReticleCoords({
          x: Math.round(e.clientX - rect.left),
          y: Math.round(e.clientY - rect.top)
        });
      } else {
        setMode('default');
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    // Smooth lerp loop for the trailing ring
    const loop = () => {
      ringPos.current.x += (mousePos.current.x - ringPos.current.x) * 0.16;
      ringPos.current.y += (mousePos.current.y - ringPos.current.y) * 0.16;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mousePos.current.x}px, ${mousePos.current.y}px, 0)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0)`;
      }

      animFrameId.current = requestAnimationFrame(loop);
    };

    animFrameId.current = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (animFrameId.current) cancelAnimationFrame(animFrameId.current);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[120] overflow-hidden">
      {/* Central Micro-Dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 -ml-1 -mt-1 w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(0,229,255,0.8)] transition-opacity duration-200"
      />

      {/* Trailing Ring / Dynamic Reticle */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 transition-transform duration-75 ease-out"
      >
        {mode === 'default' && (
          <div className="-ml-4 -mt-4 w-8 h-8 rounded-full border border-white/20 transition-all duration-300" />
        )}

        {mode === 'pointer' && (
          <div className="-ml-6 -mt-6 w-12 h-12 rounded-full border border-cyan-400/60 bg-cyan-400/10 scale-110 transition-all duration-300 shadow-[0_0_15px_rgba(0,229,255,0.3)]" />
        )}

        {mode === 'reticle' && (
          <div className="-ml-10 -mt-10 w-20 h-20 transition-all duration-300 relative">
            {/* Aerospace Reticle Corners */}
            <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-cyan-400/80" />
            <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-cyan-400/80" />
            <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-cyan-400/80" />
            <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-cyan-400/80" />

            {/* Crosshair Center Ring */}
            <div className="absolute inset-3 rounded-full border border-cyan-400/30 border-dashed animate-spin" style={{ animationDuration: '12s' }} />

            {/* Reticle Telemetry Label */}
            <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap font-mono text-[9px] text-cyan-300 bg-black/80 px-1.5 py-0.5 rounded border border-cyan-400/30">
              POS [{reticleCoords.x},{reticleCoords.y}]
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
