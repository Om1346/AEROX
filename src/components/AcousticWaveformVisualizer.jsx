import React, { useEffect, useRef } from 'react';
import { Volume2, ShieldAlert, Check } from 'lucide-react';
import { useScroll } from '../context/ScrollContext';

export default function AcousticWaveformVisualizer() {
  const canvasRef = useRef(null);
  const animFrameIdRef = useRef(null);
  const { velocity } = useScroll();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let phase = 0;

    const render = () => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      const dpr = window.devicePixelRatio || 1;

      if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
        canvas.width = width * dpr;
        canvas.height = height * dpr;
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      const midY = height / 2;
      const velMultiplier = 1 + Math.min(2.5, Math.abs(velocity) * 0.2);
      phase += 0.04 * velMultiplier;

      // Draw Grid lines
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.06)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, midY);
      ctx.lineTo(width, midY);
      ctx.stroke();

      // Waveform 1: Turbulent External Wind (Jagged & High Amplitude)
      ctx.beginPath();
      ctx.strokeStyle = 'rgba(239, 68, 68, 0.7)'; // Red/amber turbulent wind
      ctx.lineWidth = 1.5;
      for (let x = 0; x < width; x += 3) {
        const freq1 = Math.sin((x * 0.03) + phase * 1.5) * 28;
        const noise = Math.sin((x * 0.12) - phase * 3) * 12;
        const y = midY + (freq1 + noise) * (velMultiplier * 0.7);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Waveform 2: Internal Helmholtz Baffled Chamber (Silenced -14dB Harmonic)
      ctx.beginPath();
      ctx.strokeStyle = 'rgba(0, 229, 255, 0.9)'; // Cyan calmed harmonic
      ctx.lineWidth = 2.5;
      ctx.shadowColor = 'rgba(0, 229, 255, 0.8)';
      ctx.shadowBlur = 8;
      for (let x = 0; x < width; x += 3) {
        const harmonic = Math.sin((x * 0.015) + phase * 0.8) * 9;
        const y = midY + harmonic;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      ctx.restore();
      animFrameIdRef.current = requestAnimationFrame(render);
    };

    animFrameIdRef.current = requestAnimationFrame(render);
    return () => {
      if (animFrameIdRef.current) cancelAnimationFrame(animFrameIdRef.current);
    };
  }, [velocity]);

  return (
    <div className="mt-8 glass-panel p-6 rounded-2xl border border-white/10 space-y-3">
      <div className="flex items-center justify-between text-xs font-mono">
        <span className="flex items-center gap-2 text-cyan-400">
          <Volume2 className="w-4 h-4 text-cyan-400 animate-pulse" />
          HELMHOLTZ RESONATOR TELEMETRY
        </span>
        <span className="px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-400/30 text-cyan-300">
          -14 dB ATTENUATION
        </span>
      </div>

      <div className="w-full h-24 bg-neutral-950/80 rounded-xl border border-white/5 overflow-hidden relative">
        <canvas ref={canvasRef} className="w-full h-full pointer-events-none" />
      </div>

      <div className="flex items-center justify-between text-[11px] font-mono text-neutral-400 pt-1">
        <span className="flex items-center gap-1 text-red-400/80">
          <span className="w-2 h-0.5 bg-red-500" />
          Raw Atmospheric Buffeting (102 dB)
        </span>
        <span className="flex items-center gap-1 text-cyan-400">
          <span className="w-2 h-0.5 bg-cyan-400" />
          Helmholtz Dampened Chamber (88 dB)
        </span>
      </div>
    </div>
  );
}
