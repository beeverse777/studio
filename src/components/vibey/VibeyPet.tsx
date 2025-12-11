'use client';

import { useMemo } from 'react';
import { cn } from '@/lib/utils';
import type { Mood } from '@/app/page';

interface VibeyPetProps {
  mood: Mood;
  completedQuests: number;
  totalQuests: number;
}

const moodColors: Record<Mood, { body: string; shadow: string }> = {
  happy: { body: '#A7F3D0', shadow: '#34D399' }, // green-200, green-400
  sad: { body: '#BFDBFE', shadow: '#60A5FA' }, // blue-200, blue-500
  angry: { body: '#FECDD3', shadow: '#F87171' }, // red-200, red-400
  anxious: { body: '#FDE68A', shadow: '#FBBF24' }, // yellow-200, yellow-400
  neutral: { body: '#E5E7EB', shadow: '#9CA3AF' }, // gray-200, gray-400
};

const VibeyPet = ({ mood, completedQuests, totalQuests }: VibeyPetProps) => {
  const healthPercentage = totalQuests > 0 ? completedQuests / totalQuests : 1;
  const petColor = useMemo(() => moodColors[mood] || moodColors.neutral, [mood]);

  return (
    <div className="relative w-64 h-64 md:w-80 md:h-80" aria-label={`Vibey is feeling ${mood}`}>
      {mood === 'anxious' && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-full h-full rounded-full bg-yellow-400/10 animate-ping" />
        </div>
      )}
      {mood === 'angry' && (
        <div className="absolute -top-4 right-8 transform -rotate-12">
            <svg width="40" height="40" viewBox="0 0 100 100">
                <path d="M 20,20 L 80,80 M 80,20 L 20,80" stroke="#F87171" strokeWidth="10" strokeLinecap="round" />
            </svg>
        </div>
      )}
      <svg viewBox="0 0 200 200" className="w-full h-full animate-pet-breath origin-bottom">
        <defs>
          <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="8" stdDeviation="4" floodColor="rgba(0,0,0,0.1)" />
          </filter>
        </defs>
        
        {/* Shadow */}
        <ellipse cx="100" cy="180" rx="60" ry="10" fill={petColor.shadow} opacity="0.3" />

        {/* Body */}
        <path
          d="M 50,180 C 10,180 10,100 50,100 C 70,30 130,30 150,100 C 190,100 190,180 150,180 Z"
          style={{ fill: petColor.body, transition: 'fill 0.5s ease' }}
          filter="url(#shadow)"
          transform-origin="center"
        />

        {/* Wear and tear effect */}
        <path 
           d="M 50,180 C 10,180 10,100 50,100 C 70,30 130,30 150,100 C 190,100 190,180 150,180 Z"
           fill="rgba(0,0,0,0.1)"
           style={{
             clipPath: `inset(${healthPercentage * 100}% 0 0 0)`,
             transition: 'clip-path 0.5s ease'
           }}
        />

        {/* Eyes */}
        <g style={{ fill: petColor.shadow, transition: 'fill 0.5s ease' }}>
            {/* Happy */}
            <g className={cn("transition-opacity duration-300", mood === 'happy' ? 'opacity-100' : 'opacity-0')}>
                <path d="M 80 110 C 85 120, 95 120, 100 110" stroke={petColor.shadow} strokeWidth="6" fill="none" strokeLinecap="round" />
                <path d="M 120 110 C 115 120, 105 120, 100 110" stroke={petColor.shadow} strokeWidth="6" fill="none" strokeLinecap="round" />
            </g>
            {/* Sad */}
            <g className={cn("transition-opacity duration-300", mood === 'sad' ? 'opacity-100' : 'opacity-0')}>
                <circle cx="85" cy="115" r="5" />
                <circle cx="115" cy="115" r="5" />
                 <path d="M 88 118 C 83 110, 73 110, 68 118" stroke={petColor.shadow} strokeWidth="6" fill="none" strokeLinecap="round" transform="translate(15, -5)" />
                <path d="M 118 118 C 113 110, 103 110, 98 118" stroke={petColor.shadow} strokeWidth="6" fill="none" strokeLinecap="round" transform="translate(15, -5)" />
            </g>
             {/* Angry */}
            <g className={cn("transition-opacity duration-300", mood === 'angry' ? 'opacity-100' : 'opacity-0')}>
                 <line x1="75" y1="110" x2="95" y2="120" stroke={petColor.shadow} strokeWidth="6" strokeLinecap="round" />
                 <line x1="95" y1="110" x2="75" y2="120" stroke={petColor.shadow} strokeWidth="6" strokeLinecap="round" />
                 <line x1="125" y1="110" x2="105" y2="120" stroke={petColor.shadow} strokeWidth="6" strokeLinecap="round" />
                 <line x1="105" y1="110" x2="125" y2="120" stroke={petColor.shadow} strokeWidth="6" strokeLinecap="round" />
            </g>
            {/* Neutral/Anxious */}
            <g className={cn("transition-opacity duration-300", (mood === 'neutral' || mood === 'anxious') ? 'opacity-100' : 'opacity-0')}>
              <circle cx="85" cy="115" r={mood === 'anxious' ? 7 : 5} className="transition-all" />
              <circle cx="115" cy="115" r={mood === 'anxious' ? 7 : 5} className="transition-all" />
            </g>
        </g>
        
        {/* Mouth */}
         <path d={
            mood === 'happy' ? "M 90 140 Q 100 150 110 140" :
            mood === 'sad' ? "M 90 145 Q 100 135 110 145" :
            "M 90 140 L 110 140"
         } stroke={petColor.shadow} strokeWidth="5" fill="none" strokeLinecap="round" className="transition-all duration-300" />

      </svg>
    </div>
  );
};

export default VibeyPet;
