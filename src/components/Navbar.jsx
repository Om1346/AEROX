import React, { useState, useEffect, useRef } from 'react';
import { Shield, Menu, X, ArrowUpRight } from 'lucide-react';
import { useScroll } from '../context/ScrollContext';

export default function Navbar({ visible }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [navHidden, setNavHidden] = useState(false);

  const lastScrollY = useRef(0);
  const { lenis } = useScroll();

  useEffect(() => {
    const threshold = 8;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // When near the top, always show navbar
      if (currentScrollY < 60) {
        setNavHidden(false);
        setScrolled(false);
        lastScrollY.current = currentScrollY;
        return;
      }

      setScrolled(true);
      const delta = currentScrollY - lastScrollY.current;

      // If mobile menu is open, don't auto-hide
      if (mobileMenuOpen) return;

      if (Math.abs(delta) > threshold) {
        if (delta > 0) {
          // Scrolling DOWN -> HIDE navbar
          setNavHidden(true);
        } else {
          // Scrolling UP -> SHOW navbar
          setNavHidden(false);
        }
        lastScrollY.current = currentScrollY;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [mobileMenuOpen]);

  // Also hook into Lenis scroll events for instant inertia detection
  useEffect(() => {
    if (!lenis) return;

    const handleLenisScroll = (e) => {
      if (e.scroll < 60) {
        setNavHidden(false);
        return;
      }

      if (mobileMenuOpen) return;

      if (e.direction === 1 && Math.abs(e.velocity) > 0.08) {
        setNavHidden(true);
      } else if (e.direction === -1 && Math.abs(e.velocity) > 0.08) {
        setNavHidden(false);
      }
    };

    lenis.on('scroll', handleLenisScroll);
    return () => lenis.off('scroll', handleLenisScroll);
  }, [lenis, mobileMenuOpen]);

  return (
    <header
      className={`fixed top-5 left-1/2 -translate-x-1/2 z-50 w-[94%] max-w-6xl transition-all duration-500 ease-out ${
        !visible
          ? 'opacity-0 -translate-y-12 pointer-events-none'
          : navHidden
          ? 'opacity-0 -translate-y-24 pointer-events-none'
          : 'opacity-100 translate-y-0 pointer-events-auto'
      }`}
    >
      <nav
        className={`w-full px-5 sm:px-6 py-3 rounded-full flex items-center justify-between transition-all duration-300 ${
          scrolled
            ? 'glass-panel-glow border-white/20 shadow-2xl backdrop-blur-2xl bg-neutral-950/80'
            : 'glass-panel border-white/10 backdrop-blur-xl bg-black/60'
        }`}
      >
        {/* Brand Emblem */}
        <a
          href="#helmet-experience"
          className="flex items-center gap-2.5 group cursor-pointer shrink-0"
        >
          <div className="w-8 h-8 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white group-hover:bg-cyan-500/30 group-hover:border-cyan-400 transition-colors shrink-0">
            <Shield className="w-4 h-4 text-white" />
          </div>
          <div className="flex flex-col shrink-0">
            <span className="font-display font-black tracking-wider text-sm text-white whitespace-nowrap">
              AEROX CORSE
            </span>
            <span className="font-mono text-[9px] tracking-widest text-neutral-400 uppercase whitespace-nowrap">
              MODENA // EST. 2018
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-4 lg:gap-6 xl:gap-8 font-mono text-xs text-neutral-300 shrink-0">
          <a
            href="#helmet-experience"
            className="whitespace-nowrap hover:text-white transition-colors py-1"
          >
            MACHINE
          </a>
          <a
            href="#brand-reveal"
            className="whitespace-nowrap hover:text-white transition-colors py-1"
          >
            SPECIFICATION
          </a>
          <a
            href="#helmet-explosion"
            className="whitespace-nowrap text-cyan-400 hover:text-cyan-300 transition-colors py-1"
          >
            DECONSTRUCTION
          </a>
          <a
            href="#journey"
            className="whitespace-nowrap hover:text-white transition-colors py-1"
          >
            OUR JOURNEY
          </a>
          <a
            href="#founder"
            className="whitespace-nowrap hover:text-white transition-colors py-1"
          >
            MANIFESTO
          </a>
          <a
            href="#contact"
            className="whitespace-nowrap hover:text-white transition-colors py-1"
          >
            ATELIER
          </a>
        </div>

        {/* CTA Button */}
        <div className="hidden sm:flex items-center shrink-0">
          <a
            href="#contact"
            className="group px-5 py-2.5 rounded-full bg-white text-black font-semibold text-xs tracking-wider transition-all duration-300 hover:bg-neutral-200 hover:shadow-[0_0_20px_rgba(255,255,255,0.4)] flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className="whitespace-nowrap">COMMISSION SPEC</span>
            <ArrowUpRight className="w-3.5 h-3.5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden w-8 h-8 flex items-center justify-center text-white cursor-pointer"
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-3 w-full glass-panel-glow p-6 rounded-3xl border border-white/20 space-y-4 font-mono text-sm text-neutral-200 backdrop-blur-2xl bg-black/90 shadow-2xl">
          <a
            href="#helmet-experience"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 hover:text-white border-b border-white/10"
          >
            MACHINE // 360°
          </a>
          <a
            href="#brand-reveal"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 hover:text-white border-b border-white/10"
          >
            SPECIFICATION
          </a>
          <a
            href="#helmet-explosion"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-cyan-400 hover:text-white border-b border-white/10"
          >
            DECONSTRUCTION
          </a>
          <a
            href="#journey"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 hover:text-white border-b border-white/10"
          >
            OUR JOURNEY
          </a>
          <a
            href="#founder"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 hover:text-white border-b border-white/10"
          >
            FOUNDER MANIFESTO
          </a>
          <a
            href="#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 hover:text-white"
          >
            ATELIER & CONTACT
          </a>
          <div className="pt-2">
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-3 rounded-full bg-white text-black font-semibold text-xs tracking-wider flex items-center justify-center gap-2"
            >
              <span>COMMISSION SPEC</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
