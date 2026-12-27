import React from 'react';

/** Always-visible credit: a small tab on the bottom edge, below the scroll progress bars. */
export default function ConceptLabel() {
  return (
    <a
      href="https://omkasar-portfolio.vercel.app"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-0 inset-x-0 mx-auto w-fit z-[90] px-3 h-[22px] flex items-center rounded-t-lg bg-neutral-900/95 border border-b-0 border-white/15 font-mono text-[10px] leading-none text-neutral-200 whitespace-nowrap hover:text-white hover:border-white/30 transition-colors"
    >
      Concept project by Om Kasar
    </a>
  );
}
