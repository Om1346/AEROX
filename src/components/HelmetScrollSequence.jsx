import React, { useEffect, useRef, useState, useCallback } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Compass, ShieldCheck, Wind, Gauge } from 'lucide-react';
import { useScroll } from '../context/ScrollContext';

gsap.registerPlugin(ScrollTrigger);

const TOTAL_FRAMES = 179;

export default function HelmetScrollSequence({ introFinished }) {
  const containerRef = useRef(null);
  const pinnedRef = useRef(null);
  const canvasRef = useRef(null);
  const slipstreamCanvasRef = useRef(null);

  const { velocity } = useScroll();

  const [loadedCount, setLoadedCount] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [currentFrameIndex, setCurrentFrameIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSpeed, setActiveSpeed] = useState(120);

  const imagesRef = useRef([]);
  const targetFrameRef = useRef(0);
  const currentFrameRef = useRef(0);
  const animFrameIdRef = useRef(null);
  const slipstreamAnimIdRef = useRef(null);
  const particlesRef = useRef([]);

  // Preload frames
  useEffect(() => {
    let count = 0;
    const images = [];

    const testImg = new Image();
    testImg.src = '/helmet_images_webp/frame_0001.webp';

    testImg.onload = () => {
      loadAllImages('/helmet_images_webp/frame_', '.webp');
    };

    testImg.onerror = () => {
      loadAllImages('/helmet_images/frame_', '.png');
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

  // Initialize wind-tunnel particles
  useEffect(() => {
    const particles = [];
    const count = 45;
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        length: 40 + Math.random() * 90,
        speed: 12 + Math.random() * 20,
        opacity: 0,
        color: i % 3 === 0 ? 'rgba(0, 229, 255, ' : 'rgba(79, 117, 255, '
      });
    }
    particlesRef.current = particles;
  }, []);

  // Wind-tunnel slipstream rendering loop
  useEffect(() => {
    const canvas = slipstreamCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let localIntensity = 0;

    const renderSlipstream = () => {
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

      // Target intensity based on scroll velocity
      const targetIntensity = Math.min(1.2, Math.abs(velocity) * 0.12);
      localIntensity += (targetIntensity - localIntensity) * 0.1;

      if (localIntensity > 0.02) {
        particlesRef.current.forEach((p) => {
          p.x += p.speed * (1 + localIntensity * 2);
          if (p.x > width + 100) {
            p.x = -100 - Math.random() * 150;
            p.y = Math.random() * height;
          }

          const streamAlpha = localIntensity * (0.3 + Math.random() * 0.4);
          ctx.beginPath();
          const gradient = ctx.createLinearGradient(p.x, p.y, p.x + p.length, p.y);
          gradient.addColorStop(0, `${p.color}0)`);
          gradient.addColorStop(0.7, `${p.color}${streamAlpha})`);
          gradient.addColorStop(1, `${p.color}0)`);

          ctx.strokeStyle = gradient;
          ctx.lineWidth = 1.5;
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x + p.length, p.y);
          ctx.stroke();
        });
      }

      ctx.restore();
      slipstreamAnimIdRef.current = requestAnimationFrame(renderSlipstream);
    };

    slipstreamAnimIdRef.current = requestAnimationFrame(renderSlipstream);
    return () => {
      if (slipstreamAnimIdRef.current) cancelAnimationFrame(slipstreamAnimIdRef.current);
    };
  }, [velocity]);

  // Update dynamic speed gauge based on velocity
  useEffect(() => {
    const rawSpeed = Math.round(120 + Math.min(234, Math.abs(velocity) * 18));
    setActiveSpeed(rawSpeed);
  }, [velocity]);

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
      const scale = Math.min((width * 1.25) / img.naturalWidth, (height * 0.65) / img.naturalHeight);
      drawW = img.naturalWidth * scale;
      drawH = img.naturalHeight * scale;
      drawX = (width - drawW) / 2;
      drawY = (height - drawH) / 2;
    } else {
      const maxH = height * 0.82;
      const maxW = width * 0.90;
      const scale = Math.min(maxW / img.naturalWidth, maxH / img.naturalHeight);
      drawW = img.naturalWidth * scale;
      drawH = img.naturalHeight * scale;
      drawX = (width - drawW) / 2;
      drawY = (height - drawH) / 2 + 18;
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

  // GSAP ScrollTrigger Pinning
  useEffect(() => {
    if (!containerRef.current || !pinnedRef.current) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top top",
        end: "+=3200",
        pin: pinnedRef.current,
        pinSpacing: true,
        scrub: 0.2,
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

  const rotationDegrees = Math.round(scrollProgress * 360);

  // Dynamic engineering callout
  let activeCallout = null;
  if (scrollProgress >= 0.04 && scrollProgress < 0.28) {
    activeCallout = {
      tag: "PHASE 01 // AERO DYNAMICS",
      title: "Frontal Penetration Matrix",
      desc: "Wind tunnel optimized 0.284 Cd teardrop profile neutralizing lift forces at 300+ km/h."
    };
  } else if (scrollProgress >= 0.28 && scrollProgress < 0.58) {
    activeCallout = {
      tag: "PHASE 02 // CARBON ARCHITECTURE",
      title: "Autoclave Forged Monocoque",
      desc: "Multi-axial 3K pre-preg carbon fiber interlaced with high-tensile aramid ballistic filaments."
    };
  } else if (scrollProgress >= 0.58 && scrollProgress < 0.85) {
    activeCallout = {
      tag: "PHASE 03 // VENTURI THERMODYNAMICS",
      title: "Dual Negative-Pressure Scavengers",
      desc: "Six ram-air intake conduits paired with rear vortex exhaust ports purging 18L of heated air/sec."
    };
  } else if (scrollProgress >= 0.85 && scrollProgress < 0.99) {
    activeCallout = {
      tag: "PHASE 04 // VISUAL ACUITY",
      title: "Class 1 Distortion-Free Toric Shield",
      desc: "190° panoramic horizontal peripheral acuity with integrated anti-scratch Pinlock MaxVision 120."
    };
  }

  return (
    <section
      ref={containerRef}
      id="helmet-experience"
      className="relative w-full bg-black text-white"
    >
      <div
        ref={pinnedRef}
        className="w-full h-screen flex items-center justify-center overflow-hidden bg-black relative"
      >
        {/* Canvas Element for 179 frames */}
        <canvas
          ref={canvasRef}
          className="w-full h-full object-contain pointer-events-none"
        />

        {/* Animation 2: Overlaid Wind-Tunnel Aerodynamic Slipstream Canvas */}
        <canvas
          ref={slipstreamCanvasRef}
          className="absolute inset-0 w-full h-full pointer-events-none z-10"
        />

        {/* Ambient Radial Spotlight */}
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,_rgba(79,117,255,0.06)_0%,_rgba(0,0,0,0)_65%)]" />

        {/* Loading Progress */}
        {!isLoaded && loadedCount < 20 && (
          <div className="absolute bottom-12 left-1/2 -translate-x-1/2 glass-panel px-6 py-3 rounded-full flex items-center gap-3 text-xs tracking-wider font-mono text-neutral-300 z-30">
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-ping" />
            INITIALIZING NEURAL TELEMETRY ({Math.round((loadedCount / TOTAL_FRAMES) * 100)}%)
          </div>
        )}

        {/* HUD Top-Left */}
        <div
          className={`absolute top-24 left-6 md:left-12 transition-all duration-700 pointer-events-none z-20 ${
            introFinished ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
          }`}
        >
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-neutral-400">
            <Compass className="w-3.5 h-3.5 text-blue-400 animate-spin" style={{ animationDuration: '10s' }} />
            <span>Telemetry Feed</span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          </div>
          <div className="mt-1 font-display text-2xl md:text-3xl font-bold tracking-tight text-white">
            AEROX APEX-R // 360°
          </div>
          <div className="mt-1 font-mono text-xs text-neutral-400 flex items-center gap-3">
            <span>ROTATION: <strong className="text-white font-mono">{rotationDegrees}°</strong></span>
            <span className="text-neutral-600">|</span>
            <span>FRAME: <strong className="text-blue-400 font-mono">{String(currentFrameIndex + 1).padStart(3, '0')} / {TOTAL_FRAMES}</strong></span>
          </div>
        </div>

        {/* HUD Top-Right: Reactive Velocity & Engineering Metrics Widget */}
        <div
          className={`absolute top-24 right-6 md:right-12 transition-all duration-700 pointer-events-none z-20 hidden sm:block ${
            introFinished ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
          }`}
        >
          <div className="glass-panel px-5 py-3 rounded-xl border border-white/10 space-y-1.5 font-mono text-xs">
            <div className="flex items-center justify-between gap-6 text-neutral-400">
              <span className="flex items-center gap-1.5">
                <Wind className="w-3.5 h-3.5 text-blue-400" />
                DRAG COEFF
              </span>
              <span className="text-white font-medium">0.284 Cd</span>
            </div>
            {/* Dynamic Velocity Reading driven by Lenis Scroll Momentum */}
            <div className="flex items-center justify-between gap-6 text-neutral-400">
              <span className="flex items-center gap-1.5">
                <Gauge className={`w-3.5 h-3.5 ${activeSpeed > 200 ? 'text-cyan-400 animate-pulse' : 'text-blue-400'}`} />
                VELOCITY TEST
              </span>
              <span className={`font-mono font-bold transition-colors ${
                activeSpeed > 220 ? 'text-cyan-300 drop-shadow-[0_0_8px_rgba(0,229,255,0.6)]' : 'text-white'
              }`}>
                {activeSpeed} KM/H
              </span>
            </div>
            <div className="flex items-center justify-between gap-6 text-neutral-400">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
                SHELL MASS
              </span>
              <span className="text-white font-medium">1,280 G</span>
            </div>
          </div>
        </div>

        {/* Dynamic Chapter Callout */}
        {activeCallout && (
          <div className="absolute left-6 md:left-12 bottom-24 md:bottom-20 max-w-sm md:max-w-md pointer-events-none transition-all duration-500 transform translate-y-0 opacity-100 z-20">
            <div className="glass-panel p-5 md:p-6 rounded-2xl border border-white/15 bg-black/70 shadow-2xl backdrop-blur-xl">
              <span className="inline-block px-2.5 py-1 rounded bg-blue-500/10 border border-blue-500/30 text-blue-400 font-mono text-[10px] md:text-xs tracking-wider uppercase">
                {activeCallout.tag}
              </span>
              <h3 className="mt-2 font-display text-lg md:text-xl font-bold tracking-tight text-white">
                {activeCallout.title}
              </h3>
              <p className="mt-1.5 text-xs md:text-sm text-neutral-300 leading-relaxed font-sans">
                {activeCallout.desc}
              </p>
            </div>
          </div>
        )}

        {/* Timeline Progress Scrub Bar */}
        <div className="absolute bottom-6 left-6 right-6 md:left-12 md:right-12 z-20 pointer-events-none">
          <div className="flex items-center justify-between text-[11px] font-mono text-neutral-500 mb-2">
            <span>ROTATIONAL APEX</span>
            <span>{Math.round(scrollProgress * 100)}% COMPLETE</span>
          </div>
          <div className="w-full h-1 bg-neutral-800/80 rounded-full overflow-hidden backdrop-blur-sm">
            <div
              className="h-full bg-gradient-to-r from-blue-500 via-indigo-400 to-cyan-400 transition-all duration-75 ease-out rounded-full shadow-[0_0_12px_rgba(59,130,246,0.8)]"
              style={{ width: `${Math.max(2, scrollProgress * 100)}%` }}
            />
          </div>
        </div>

        {/* Scroll To Explore Indicator */}
        {scrollProgress < 0.04 && introFinished && (
          <div className="absolute bottom-16 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none z-20 animate-bounce duration-1000">
            <span className="text-[11px] font-mono tracking-widest text-neutral-400 uppercase">
              SCROLL TO ROTATE
            </span>
            <div className="w-6 h-10 rounded-full border border-neutral-600 flex items-start justify-center p-1.5">
              <div className="w-1.5 h-2.5 bg-blue-400 rounded-full animate-pulse" />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
