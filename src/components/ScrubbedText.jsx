import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function ScrubbedText({ text, className = "", highlightWords = [] }) {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const words = containerRef.current.querySelectorAll('.scrub-word');
    if (!words || words.length === 0) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        words,
        {
          opacity: 0.18,
          color: '#71717a',
          y: 4
        },
        {
          opacity: 1,
          color: '#ffffff',
          y: 0,
          stagger: 0.05,
          ease: 'power1.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 82%',
            end: 'bottom 48%',
            scrub: 0.5
          }
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [text]);

  const words = text.split(' ');

  return (
    <p ref={containerRef} className={`leading-relaxed font-sans ${className}`}>
      {words.map((word, i) => {
        const cleanWord = word.replace(/[^a-zA-Z0-9]/g, '');
        const isHighlight = highlightWords.includes(cleanWord);
        return (
          <span
            key={i}
            className={`scrub-word inline-block mr-[0.28em] will-change-transform ${
              isHighlight ? 'font-semibold text-blue-400' : ''
            }`}
          >
            {word}
          </span>
        );
      })}
    </p>
  );
}
