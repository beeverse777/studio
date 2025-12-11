'use client';

import { useEffect, useState } from 'react';
import VibeyPet from '@/components/vibey/VibeyPet';
import { cn } from '@/lib/utils';

interface SplashScreenProps {
  onFinished: () => void;
}

const SplashScreen = ({ onFinished }: SplashScreenProps) => {
  const [isFadingOut, setIsFadingOut] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => {
      setIsFadingOut(true);
    }, 2000); // Start fading after 2 seconds

    const finishTimer = setTimeout(() => {
      onFinished();
    }, 3000); // Finish after 3 seconds (1s for fade)

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(finishTimer);
    };
  }, [onFinished]);

  return (
    <div
      className={cn(
        'fixed inset-0 z-50 flex flex-col items-center justify-center bg-background transition-opacity duration-1000',
        isFadingOut ? 'opacity-0' : 'opacity-100'
      )}
    >
      <div className="relative w-64 h-64 md:w-80 md:h-80">
        <VibeyPet mood="happy" completedQuests={1} totalQuests={1} skin="default" accessory="none" />
      </div>
      <h1 className="mt-8 text-4xl font-bold text-foreground animate-fade-in-up">Vibey Haven</h1>
      <p className="text-muted-foreground animate-fade-in-up" style={{ animationDelay: '0.2s' }}>Your cozy space for self-care.</p>
    </div>
  );
};

export default SplashScreen;
