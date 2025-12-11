'use client';
import type { PetProps } from '@/components/vibey/VibeyPet';
import { cn } from '@/lib/utils';

const TurtlePet = ({ mood, color, healthPercentage }: PetProps) => {
  return (
    <svg viewBox="0 0 200 200" className="w-full h-full animate-pet-breath origin-bottom">
      <defs>
        <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="8" stdDeviation="4" floodColor="rgba(0,0,0,0.1)" />
        </filter>
      </defs>

      {/* Shadow */}
      <ellipse cx="100" cy="180" rx="70" ry="10" fill={color.shadow} opacity="0.3" />

      {/* Body */}
      <g style={{ fill: color.body, transition: 'fill 0.5s ease' }} filter="url(#shadow)">
        {/* Head */}
        <circle cx="100" cy="100" r="30" />
        {/* Shell */}
        <path d="M 50 180 Q 100 80 150 180 Z" />
      </g>

      {/* Eyes */}
      <g style={{ fill: color.shadow, transition: 'fill 0.5s ease' }}>
        <circle cx="90" cy="95" r="4" />
        <circle cx="110" cy="95" r="4" />
      </g>

      {/* Mouth */}
      <path d={
          mood === 'happy' ? "M 95 110 Q 100 115 105 110" :
          mood === 'sad' ? "M 95 115 Q 100 110 105 115" :
          "M 95 110 L 105 110"
        } stroke={color.shadow} strokeWidth="3" fill="none" strokeLinecap="round" className="transition-all duration-300" />
    </svg>
  );
};

export default TurtlePet;
