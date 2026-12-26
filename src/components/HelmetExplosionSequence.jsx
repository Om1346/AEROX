import React, { useEffect, useRef, useState, useCallback } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Layers, Shield, Cpu, Sparkles, RefreshCw, Box } from 'lucide-react';
import { useScroll } from '../context/ScrollContext';

gsap.registerPlugin(ScrollTrigger);

const TOTAL_FRAMES = 192;

export default function HelmetExplosionSequence() {
  const containerRef = useRef(null);
  const pinnedRef = useRef(null);
  const canvasRef = useRef(null);

  const { velocity } = useScroll();

  const [loadedCount, setLoadedCount] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [currentFrameIndex, setCurrentFrameIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);

  const imagesRef = useRef([]);
  const targetFrameRef = useRef(0);
  const currentFrameRef = useRef(0);
  const animFrameIdRef = useRef(null);

  // Preload 192 frames
  useEffect(() => {
    let count = 0;
    const images = [];

    // Prioritize WebP for 10.3MB instant load; fallback seamlessly to PNG
    const testImg = new Image();
    testImg.src = '/helmet_explosion_webp/frame_0001.webp';

    testImg.onload = () => {
      loadAllImages('/helmet_explosion_webp/frame_', '.webp');
    };

    testImg.onerror = () => {
      loadAllImages('/helmet_explosion/frame_', '.png');
    };

    function loadAllImages(prefix, ext) {
      for (let i = 1; i <= TOTAL_FRAMES; i++) {
        const frameNum = String(i).padStart(4, '0');
        const img = new Image();
        img.src = `${prefix}${frameNum}${ext}`;

        img.onload = () => {
          count++;
          setLoadedCount(count);
          if (count === 1) {
            drawFrame(0);
          }
          if (count === TOTAL_FRAMES) {
            setIsLoaded(true);
            ScrollTrigger.refresh();
          }
        };

        img.onerror = () => {
          count++;
          setLoadedCount(count);
          if (count === TOTAL_FRAMES) {
            setIsLoaded(true);
            ScrollTrigger.refresh();
          }
        };

        images.push(img);
      }
      imagesRef.current = images;
    }

    return () => {
      if (animFrameIdRef.current) {
        cancelAnimationFrame(animFrameIdRef.current);
      }
    };
  }, []);

  // Draw frame on canvas with crisp retina DPI and centered aspect-fit
  const drawFrame = useCallback((index) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = imagesRef.current[index];
    if (!img || !img.complete || img.naturalWidth === 0) return;

    const dpr = window.devicePixelRatio || 1;
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;

    if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
      canvas.width = width * dpr;
      canvas.height = height * dpr;
    }

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, width, height);

    let drawW, drawH, drawX, drawY;

    if (width < 768) {
      // Mobile screens
      const scale = Math.min((width * 1.25) / img.naturalWidth, (height * 0.70) / img.naturalHeight);
      drawW = img.naturalWidth * scale;
      drawH = img.naturalHeight * scale;
      drawX = (width - drawW) / 2;
      drawY = (height - drawH) / 2;
    } else {
      // Desktop / Laptop screens
      const maxH = height * 0.84;
      const maxW = width * 0.92;
      const scale = Math.min(maxW / img.naturalWidth, maxH / img.naturalHeight);
      drawW = img.naturalWidth * scale;
      drawH = img.naturalHeight * scale;
      drawX = (width - drawW) / 2;
      drawY = (height - drawH) / 2;
    }

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(img, drawX, drawY, drawW, drawH);
    ctx.restore();
  }, []);

  // Smooth spring lerp loop
  useEffect(() => {
    const updateLoop = () => {
      const diff = targetFrameRef.current - currentFrameRef.current;
      if (Math.abs(diff) > 0.04) {
        currentFrameRef.current += diff * 0.22;
        const roundedIndex = Math.min(
          TOTAL_FRAMES - 1,
          Math.max(0, Math.round(currentFrameRef.current))
        );
        drawFrame(roundedIndex);
        setCurrentFrameIndex(roundedIndex);
      }
      animFrameIdRef.current = requestAnimationFrame(updateLoop);
    };

    animFrameIdRef.current = requestAnimationFrame(updateLoop);
    return () => {
      if (animFrameIdRef.current) cancelAnimationFrame(animFrameIdRef.current);
    };
  }, [drawFrame]);

  // Window resize handler
  useEffect(() => {
    const handleResize = () => {
      const roundedIndex = Math.min(
        TOTAL_FRAMES - 1,
        Math.max(0, Math.round(currentFrameRef.current))
      );
      drawFrame(roundedIndex);
      ScrollTrigger.refresh();
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [drawFrame]);

  // GSAP ScrollTrigger Pinning for Explosion Sequence
  useEffect(() => {
    if (!containerRef.current || !pinnedRef.current) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top top",
        end: "+=3200", // 3200px of scrolling for 192 frames
        pin: pinnedRef.current,
        pinSpacing: true,
        scrub: 0.2, // responsive scrub
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const progress = self.progress;
          setScrollProgress(progress);
          targetFrameRef.current = progress * (TOTAL_FRAMES - 1);
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  // Milestone logic mapped directly to the 2-way Deconstruction -> Reconstruction physics
  let activePhase = null;
  let statusMode = "DECONSTRUCTING";

  if (currentFrameIndex <= 45) {
    statusMode = "DECONSTRUCTING";
    activePhase = {
      tag: "PHASE 01 // SHELL DECOUPLING",
      stage: "STAGE 01",
      title: "Autoclave Monocoque Release",
      desc: "Toray T1100 3K pre-preg carbon outer shell uncouples in zero-gravity space, separating from the primary structural matrix.",
      icon: Shield
    };
  } else if (currentFrameIndex <= 95) {
    statusMode = "DECONSTRUCTING";
    activePhase = {
      tag: "PHASE 02 // ANATOMICAL DISPERSION",
      stage: "STAGE 02",
      title: "Multi-Density Core Exposure",
      desc: "5-zone progressive EPS impact liner and venturi thermal extraction channels decouple outward into spatial orbit.",
      icon: Layers
    };
  } else if (currentFrameIndex <= 125) {
    statusMode = "MAXIMUM EXPANSION";
    activePhase = {
      tag: "PHASE 03 // PEAK DECONSTRUCTION",
      stage: "STAGE 03",
      title: "Total Internal Architecture",
      desc: "Maximum distance reached. Every sub-millimeter component is suspended in 3D orbit for complete internal inspection.",
      icon: Box
    };
  } else if (currentFrameIndex <= 165) {
    statusMode = "REASSEMBLING";
    activePhase = {
      tag: "PHASE 04 // PRECISION RECONVERGENCE",
      stage: "STAGE 04",
      title: "Magnetic Realignment",
      desc: "Internal guidance channels draw components inward; the EPS core seats securely within the carbon matrix with sub-millimeter precision.",
      icon: RefreshCw
    };
  } else {
    statusMode = "LOCKED SOLID";
    activePhase = {
      tag: "PHASE 05 // STRUCTURAL UNIFICATION",
      stage: "STAGE 05",
      title: "Monocoque Locked Solid",
      desc: "Carbon shell seals, visor latches into optical track, and the helmet returns to its indestructible aerodynamic solid form.",
      icon: Sparkles
    };
  }

  const PhaseIcon = activePhase.icon;

  return (
    <section
      ref={containerRef}
      id="helmet-explosion"
      className="relative w-full bg-black text-white border-t border-neutral-900"
    >
      {/* 
        Pinned Fullscreen Viewport:
        Locks to the screen while scrubbing the 192 deconstruction/reconstruction frames.
      */}
      <div
        ref={pinnedRef}
        className="w-full h-screen flex items-center justify-center overflow-hidden bg-black relative"
      >
        {/* Canvas Element for 192 frames */}
        <canvas
          ref={canvasRef}
          className="w-full h-full object-contain pointer-events-none"
        />

        {/* Ambient Radial Spotlight */}
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,_rgba(0,229,255,0.06)_0%,_rgba(0,0,0,0)_65%)]" />

        {/* Loading Progress */}
        {!isLoaded && loadedCount < 20 && (
          <div className="absolute bottom-12 left-1/2 -translate-x-1/2 glass-panel px-6 py-3 rounded-full flex items-center gap-3 text-xs tracking-wider font-mono text-neutral-300 z-30">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
            SYNCHRONIZING EXPLOSION TELEMETRY ({Math.round((loadedCount / TOTAL_FRAMES) * 100)}%)
          </div>
        )}

        {/* Chapter Transition Header at Top */}
        <div className="absolute top-10 left-6 right-6 md:left-12 md:right-12 z-20 pointer-events-none flex flex-col md:flex-row items-start md:items-center justify-between gap-2 border-b border-white/10 pb-4">
          <div>
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-cyan-400">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              <span>Internal Deconstruction & Reassembly Kinetics</span>
            </div>
            <h2 className="font-display text-xl sm:text-2xl md:text-3xl font-black text-white uppercase tracking-tight mt-0.5">
              WANT TO VIEW THE HELMET FROM INSIDE?
            </h2>
          </div>

          <div className="flex items-center gap-3 font-mono text-xs text-neutral-400">
            <span className={`px-2.5 py-1 rounded border uppercase tracking-wider font-semibold ${
              statusMode === 'MAXIMUM EXPANSION'
                ? 'bg-purple-500/20 border-purple-400 text-purple-300 shadow-[0_0_12px_rgba(168,85,247,0.5)]'
                : statusMode === 'REASSEMBLING'
                ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300 shadow-[0_0_12px_rgba(16,185,129,0.5)]'
                : statusMode === 'LOCKED SOLID'
                ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300 shadow-[0_0_12px_rgba(0,229,255,0.5)]'
                : 'bg-blue-500/20 border-blue-400 text-blue-300'
            }`}>
              {statusMode}
            </span>
            <span>FRAME: <strong className="text-white">{String(currentFrameIndex + 1).padStart(3, '0')} / {TOTAL_FRAMES}</strong></span>
          </div>
        </div>

        {/* Dynamic Phase HUD Floating Card on Left */}
        <div className="absolute left-6 md:left-12 bottom-24 md:bottom-20 max-w-sm md:max-w-md pointer-events-none transition-all duration-300 z-20">
          <div className="glass-panel-glow p-6 rounded-2xl border border-white/15 bg-black/75 shadow-2xl backdrop-blur-xl">
            <div className="flex items-center justify-between gap-4">
              <span className="px-2.5 py-1 rounded bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 font-mono text-[10px] md:text-xs tracking-wider uppercase">
                {activePhase.tag}
              </span>
              <div className="w-8 h-8 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-cyan-400">
                <PhaseIcon className="w-4 h-4" />
              </div>
            </div>

            <h3 className="mt-3 font-display text-lg md:text-xl font-bold tracking-tight text-white">
              {activePhase.title}
            </h3>
            <p className="mt-1.5 text-xs md:text-sm text-neutral-300 leading-relaxed font-sans">
              {activePhase.desc}
            </p>

            {/* Kinetic direction indicator */}
            <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-neutral-400">
              <span>PROGRESSION:</span>
              <span className="text-cyan-300 font-bold">
                {currentFrameIndex < 96
                  ? `EXPLODING APART (${Math.round((currentFrameIndex / 96) * 100)}%)`
                  : currentFrameIndex < 125
                  ? 'MAXIMUM INTERNAL APEX'
                  : `REASSEMBLING (${Math.round(((currentFrameIndex - 125) / (TOTAL_FRAMES - 125)) * 100)}%)`}
              </span>
            </div>
          </div>
        </div>

        {/* Dynamic 2-Way Timeline Progress Scrub Bar at Bottom */}
        <div className="absolute bottom-6 left-6 right-6 md:left-12 md:right-12 z-20 pointer-events-none">
          <div className="flex items-center justify-between text-[11px] font-mono text-neutral-400 mb-2">
            <span className="flex items-center gap-1.5 text-cyan-400">
              <RefreshCw className="w-3 h-3 animate-spin" style={{ animationDuration: '8s' }} />
              <span>DECONSTRUCTION & REASSEMBLY ARC</span>
            </span>
            <span>
              {currentFrameIndex <= 96
                ? `${Math.round((currentFrameIndex / 96) * 100)}% EXPLODED`
                : `${Math.round(((currentFrameIndex - 96) / (TOTAL_FRAMES - 96)) * 100)}% RECONSTRUCTED`}
            </span>
          </div>
          <div className="w-full h-1 bg-neutral-800/80 rounded-full overflow-hidden backdrop-blur-sm">
            <div
              className="h-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 transition-all duration-75 ease-out rounded-full shadow-[0_0_12px_rgba(0,229,255,0.8)]"
              style={{ width: `${Math.max(2, scrollProgress * 100)}%` }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
