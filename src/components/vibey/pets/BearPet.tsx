'use client';
import type { PetProps } from '@/components/vibey/VibeyPet';
import { cn } from '@/lib/utils';

const BearPet = ({ mood, color, healthPercentage }: PetProps) => {
  return (
    <svg viewBox="0 0 200 200" className="w-full h-full animate-pet-breath origin-bottom">
      <defs>
        <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="8" stdDeviation="4" floodColor="rgba(0,0,0,0.1)" />
        </filter>
      </defs>

      {/* Shadow */}
      <ellipse cx="100" cy="180" rx="60" ry="10" fill={color.shadow} opacity="0.3" />

      {/* Body */}
      <path
        d="M 50,180 C 10,180 10,100 50,100 C 70,30 130,30 150,100 C 190,100 190,180 150,180 Z"
        style={{ fill: color.body, transition: 'fill 0.5s ease' }}
        filter="url(#shadow)"
        transform-origin="center"
      />
      
      {/* Ears */}
      <circle cx="65" cy="70" r="15" style={{ fill: color.body, transition: 'fill 0.5s ease' }} />
      <circle cx="135" cy="70" r="15" style={{ fill: color.body, transition: 'fill 0.5s ease' }} />

      {/* Eyes */}
      <g style={{ fill: color.shadow, transition: 'fill 0.5s ease' }}>
        <circle cx="85" cy="115" r="5" />
        <circle cx="115" cy="115" r="5" />
      </g>
      
      {/* Muzzle */}
      <ellipse cx="100" cy="130" rx="25" ry="20" fill={color.body} style={{ filter: 'brightness(0.95)'}} />
      <circle cx="100" cy="125" r="5" fill={color.shadow} />
      <path d="M100 125 V 135" stroke={color.shadow} strokeWidth="2" />
      
      {/* Mouth */}
      <path d={
        mood === 'happy' ? "M 90 140 Q 100 150 110 140" :
        mood === 'sad' ? "M 90 145 Q 100 135 110 145" :
        "M 90 140 L 110 140"
      } stroke={color.shadow} strokeWidth="2" fill="none" strokeLinecap="round" className="transition-all duration-300" />

    </svg>
  );
};

export default BearPet;
