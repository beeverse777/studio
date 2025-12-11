'use client';

import { useMemo } from 'react';
import type { Mood } from '@/app/page';

interface HappinessMeterProps {
  score: number;
  mood: Mood;
}

const moodColors: Record<Mood, string> = {
  happy: 'hsl(140, 70%, 60%)',
  sad: 'hsl(210, 70%, 60%)',
  angry: 'hsl(0, 70%, 60%)',
  anxious: 'hsl(45, 70%, 60%)',
  neutral: 'hsl(180, 50%, 60%)',
};

const HappinessMeter = ({ score, mood }: HappinessMeterProps) => {
  const radius = 60;
  const circumference = Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  const color = useMemo(() => moodColors[mood] || moodColors.neutral, [mood]);

  return (
    <div className="relative flex flex-col items-center">
      <svg width="160" height="90" viewBox="0 0 160 90">
        <path
          d="M 20 80 A 60 60 0 0 1 140 80"
          fill="none"
          stroke="hsl(var(--muted))"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <path
          d="M 20 80 A 60 60 0 0 1 140 80"
          fill="none"
          stroke={color}
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 0.5s ease-out, stroke 0.5s ease' }}
        />
      </svg>
      <div className="absolute bottom-[-10px] text-center">
        <span className="text-3xl font-bold text-foreground/90 drop-shadow-sm">{score}</span>
        <span className="text-sm font-medium text-muted-foreground">/100</span>
        <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground">HAPPINESS</p>
      </div>
    </div>
  );
};

export default HappinessMeter;
