'use client';

import { useMemo } from 'react';
import { cn } from '@/lib/utils';
import type { Mood } from '@/app/page';
import DefaultPet from '@/components/vibey/pets/DefaultPet';
import TurtlePet from '@/components/vibey/pets/TurtlePet';
import CatPet from '@/components/vibey/pets/CatPet';
import BearPet from '@/components/vibey/pets/BearPet';
import DogPet from '@/components/vibey/pets/DogPet';
import Hat from '@/components/vibey/accessories/Hat';
import Glasses from '@/components/vibey/accessories/Glasses';
import Bowtie from '@/components/vibey/accessories/Bowtie';

export type Skin = 'default' | 'turtle' | 'cat' | 'bear' | 'dog';
export type Accessory = 'none' | 'hat' | 'glasses' | 'bowtie';

export interface PetProps {
  mood: Mood;
  completedQuests: number;
  totalQuests: number;
  color: { body: string; shadow: string };
  healthPercentage: number;
}

interface VibeyPetProps {
  mood: Mood;
  completedQuests: number;
  totalQuests: number;
  skin: Skin;
  accessory: Accessory;
}

const moodColors: Record<Mood, { body: string; shadow: string }> = {
  happy: { body: '#A7F3D0', shadow: '#34D399' }, // green-200, green-400
  sad: { body: '#BFDBFE', shadow: '#60A5FA' }, // blue-200, blue-500
  angry: { body: '#FECDD3', shadow: '#F87171' }, // red-200, red-400
  anxious: { body: '#FDE68A', shadow: '#FBBF24' }, // yellow-200, yellow-400
  neutral: { body: '#E5E7EB', shadow: '#9CA3AF' }, // gray-200, gray-400
};

const VibeyPet = ({ mood, completedQuests, totalQuests, skin, accessory }: VibeyPetProps) => {
  const healthPercentage = totalQuests > 0 ? completedQuests / totalQuests : 1;
  
  const petColor = useMemo(() => {
    if (mood === 'happy' && (mood === 'sad' || mood === 'angry')) {
      return moodColors.happy;
    }
    return moodColors[mood] || moodColors.neutral;
  }, [mood]);

  const petProps: PetProps = {
    mood,
    completedQuests,
    totalQuests,
    color: petColor,
    healthPercentage,
  };

  const renderSkin = () => {
    switch (skin) {
      case 'turtle':
        return <TurtlePet {...petProps} />;
      case 'cat':
        return <CatPet {...petProps} />;
      case 'bear':
        return <BearPet {...petProps} />;
      case 'dog':
        return <DogPet {...petProps} />;
      default:
        return <DefaultPet {...petProps} />;
    }
  };

  const renderAccessory = () => {
    switch (accessory) {
      case 'hat':
        return <Hat />;
      case 'glasses':
        return <Glasses />;
      case 'bowtie':
        return <Bowtie />;
      default:
        return null;
    }
  };

  return (
    <div className="relative w-64 h-64 md:w-80 md:h-80 cursor-pointer" aria-label={`Vibey is feeling ${mood}`}>
      {mood === 'anxious' && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-full h-full rounded-full bg-yellow-400/10 animate-ping" />
        </div>
      )}
      {mood === 'angry' && (
        <div className="absolute -top-4 right-8 transform -rotate-12">
            <svg width="40" height="40" viewBox="0 0 100 100">
                <path d="M 20,20 L 80,80 M 80,20 L 20,80" stroke={petColor.shadow} strokeWidth="10" strokeLinecap="round" />
            </svg>
        </div>
      )}
      <div className="relative w-full h-full">
        {renderSkin()}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
          {renderAccessory()}
        </div>
      </div>
    </div>
  );
};

export default VibeyPet;
