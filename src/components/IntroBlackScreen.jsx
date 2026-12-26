import React, { useState, useEffect } from 'react';

/**
 * Pure Black Screen Intro
 * Requirement:
 * "The user lands on the page... then the black screen appears, pure black screen no content on it..
 * the black screen will remain on until 1 second passes, then the helmet animation will start..."
 */
export default function IntroBlackScreen({ onComplete }) {
  const [stage, setStage] = useState('black'); // 'black' -> 'fading' -> 'done'

  useEffect(() => {
    // Lock scroll during the 1-second pure black intro
    document.body.style.overflow = 'hidden';

    // Hold pure black screen for exactly 1.0 second (1000ms) with zero content
    const holdTimer = setTimeout(() => {
      document.body.style.overflow = '';
      setStage('fading');
      if (onComplete) {
        onComplete();
      }
    }, 1000);

    // Fade out overlay smoothly after the 1 second hold
    const fadeTimer = setTimeout(() => {
      setStage('done');
    }, 2200);

    return () => {
      document.body.style.overflow = '';
      clearTimeout(holdTimer);
      clearTimeout(fadeTimer);
    };
  }, [onComplete]);

  if (stage === 'done') {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] bg-black transition-opacity duration-1000 ease-out pointer-events-none ${
        stage === 'fading' ? 'opacity-0' : 'opacity-100'
      }`}
    />
  );
}
