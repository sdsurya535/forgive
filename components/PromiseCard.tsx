
import React, { useState } from 'react';
import { PromiseCardData } from '../types';

interface PromiseCardProps {
  data: PromiseCardData;
}

export const PromiseCard: React.FC<PromiseCardProps> = ({ data }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div 
      className="relative h-64 w-full cursor-pointer group perspective-1000"
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <div 
        className={`relative w-full h-full transition-transform duration-1000 transform-style-3d ${isFlipped ? 'rotate-y-180' : ''}`}
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Front */}
        <div 
          className="absolute inset-0 bg-slate-900/40 backdrop-blur-md border border-white/5 rounded-3xl flex flex-col items-center justify-center p-6 backface-hidden shadow-2xl transition-colors hover:bg-slate-900/60"
          style={{ backfaceVisibility: 'hidden' }}
        >
          <span className="text-5xl mb-6 filter drop-shadow-[0_0_10px_rgba(255,255,255,0.3)] transition-transform duration-500 group-hover:scale-125">{data.icon}</span>
          <h3 className="text-xl font-serif gold-text tracking-[0.3em] uppercase font-light">{data.title}</h3>
        </div>

        {/* Back */}
        <div 
          className="absolute inset-0 bg-black border gold-border/30 rounded-3xl flex items-center justify-center p-10 backface-hidden rotate-y-180 shadow-[0_0_50px_rgba(191,149,63,0.1)]"
          style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
        >
          <p className="text-center font-serif text-slate-200 leading-relaxed italic text-xl">
            "{data.promise}"
          </p>
        </div>
      </div>
    </div>
  );
};
