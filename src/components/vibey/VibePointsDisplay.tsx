'use client';

import CoinIcon from '@/components/icons/CoinIcon';

interface VibePointsDisplayProps {
  points: number;
}

const VibePointsDisplay = ({ points }: VibePointsDisplayProps) => {
  return (
    <div className="flex items-center gap-2 rounded-full bg-card/80 p-2 pr-4 shadow-sm border">
      <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/20">
        <CoinIcon className="w-5 h-5 text-primary" />
      </div>
      <span className="text-lg font-bold text-foreground/90">{points}</span>
    </div>
  );
};

export default VibePointsDisplay;
