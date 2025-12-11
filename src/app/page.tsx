'use client';

import { useState, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { getNewQuestsAction } from './actions';

import VibeyPet from '@/components/vibey/VibeyPet';
import HappinessMeter from '@/components/vibey/HappinessMeter';
import MoodCheckInSheet from '@/components/vibey/MoodCheckInSheet';
import QuestsSheet from '@/components/vibey/QuestsSheet';
import CrisisMode from '@/components/vibey/CrisisMode';
import PetNameEditor from '@/components/vibey/PetNameEditor';
import PointsAnimation from '@/components/vibey/PointsAnimation';
import QuickActionBar from '@/components/vibey/QuickActionBar';
import CustomizationSheet from '@/components/vibey/CustomizationSheet';
import SplashScreen from '@/components/vibey/SplashScreen';
import type { Skin, Accessory } from '@/components/vibey/VibeyPet';
import PetHouse from '@/components/vibey/PetHouse';
import PlayBall from '@/components/vibey/PlayBall';
import VibePointsDisplay from '@/components/vibey/VibePointsDisplay';
import BasketballMinigame from '@/components/vibey/minigames/BasketballMinigame';


export type Mood = 'happy' | 'sad' | 'angry' | 'anxious' | 'neutral';
export type Quest = { id: number; text: string; completed: boolean };

const initialQuests: Quest[] = [
  { id: 1, text: 'Drink a glass of water', completed: false },
  { id: 2, text: 'Stretch for 5 minutes', completed: false },
  { id: 3, text: 'Write down one thing you are grateful for', completed: false },
];

export default function Home() {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(true);
  const [petName, setPetName] = useState('Vibey');
  const [happinessLevel, setHappinessLevel] = useState(78);
  const [vibePoints, setVibePoints] = useState(100);
  const [mood, setMood] = useState<Mood>('neutral');
  const [quests, setQuests] = useState<Quest[]>(initialQuests);
  const [currentSkin, setCurrentSkin] = useState<Skin>('default');
  const [activeAccessory, setActiveAccessory] = useState<Accessory>('none');

  const [isMoodSheetOpen, setMoodSheetOpen] = useState(false);
  const [isQuestsSheetOpen, setQuestsSheetOpen] = useState(false);
  const [isCustomizationSheetOpen, setCustomizationSheetOpen] = useState(false);
  const [isMinigameActive, setIsMinigameActive] = useState(false);

  const [pointAnimKey, setPointAnimKey] = useState(0);
  const [pointAnimValue, setPointAnimValue] = useState(0);

  const [isPetting, setIsPetting] = useState(false);
  const [isEating, setIsEating] = useState(false);

  const triggerPointsAnimation = (points: number) => {
    setPointAnimValue(points);
    setPointAnimKey(prev => prev + 1);
  };

  const handleMoodLog = (newMood: Mood) => {
    setMood(newMood);
    let happinessChange = 0;
    let toastDescription = `You've logged your mood.`;
    
    if (newMood === 'happy') {
      happinessChange = 15;
      toastDescription = `Your pet's happiness increased!`;
    } else if (newMood === 'sad' || newMood === 'angry' || newMood === 'anxious') {
      happinessChange = -10;
      toastDescription = `Your pet's happiness decreased. Let's complete some quests!`;
    }

    if (happinessChange !== 0) {
      setHappinessLevel(prev => Math.max(0, Math.min(100, prev + happinessChange)));
    }
    
    setMoodSheetOpen(false);
    toast({
      title: "Mood logged!",
      description: toastDescription,
    })
  };

  const handleCompleteQuest = (questId: number) => {
    setQuests(prevQuests =>
      prevQuests.map(q => {
        if (q.id === questId && !q.completed) {
          const points = 10;
          setVibePoints(prev => prev + points);
          triggerPointsAnimation(points);
          toast({
            title: "Quest completed!",
            description: `You earned ${points} Vibe Points.`,
          });
          return { ...q, completed: true };
        }
        return q;
      })
    );
  };

  const handleGenerateQuests = async () => {
    const newQuestStrings = await getNewQuestsAction(mood);
    const newQuests = newQuestStrings.map((text, index) => ({
      id: Date.now() + index,
      text,
      completed: false
    }));
    setQuests(newQuests);
    toast({
      title: "New quests generated!",
      description: "Your new daily quests are ready."
    })
  };

  const handlePet = () => {
    setIsPetting(true);
    setTimeout(() => setIsPetting(false), 1000);
  };
  
  const handleFeedPet = () => {
    const points = 5;
    setVibePoints(prev => prev + points);
    triggerPointsAnimation(points);
    setIsEating(true);
    setTimeout(() => setIsEating(false), 1500);
    toast({
      title: 'Yum!',
      description: `You earned ${points} Vibe Points for feeding your pet.`,
    });
  };

  const onScore = (points: number) => {
    setVibePoints(prev => prev + points);
    triggerPointsAnimation(points);
    toast({
      title: "Swish!",
      description: `You earned ${points} Vibe Points!`,
    });
  };

  const completedQuestsCount = quests.filter(q => q.completed).length;

  useEffect(() => {
    const savedSkin = localStorage.getItem('vibey-skin') as Skin | null;
    const savedAccessory = localStorage.getItem('vibey-accessory') as Accessory | null;
    if (savedSkin) setCurrentSkin(savedSkin);
    if (savedAccessory) setActiveAccessory(savedAccessory);
  }, []);

  const handleSkinChange = (skin: Skin) => {
    setCurrentSkin(skin);
    localStorage.setItem('vibey-skin', skin);
  }

  const handleAccessoryChange = (accessory: Accessory) => {
    setActiveAccessory(accessory);
    localStorage.setItem('vibey-accessory', accessory);
  }


  if (isLoading) {
    return <SplashScreen onFinished={() => setIsLoading(false)} />;
  }

  return (
    <div className="relative flex h-screen w-full flex-col items-center justify-between overflow-hidden bg-background p-4 pt-8 md:p-8">
      <header className="absolute top-0 left-0 right-0 flex justify-between items-start pt-6 px-6">
        <VibePointsDisplay points={vibePoints} />
        <HappinessMeter score={happinessLevel} mood={mood} />
        <div className="w-28 flex justify-end">
          <CrisisMode />
        </div>
      </header>
      
      <main className="flex flex-col items-center justify-center flex-grow w-full h-full pt-16 md:pt-24">
        <div className="relative">
          <PointsAnimation key={pointAnimKey} points={pointAnimValue} />
          <PetHouse />
          <div className="relative z-10" onClick={handlePet}>
            <VibeyPet 
              mood={isPetting || isEating ? 'happy' : mood} 
              completedQuests={completedQuestsCount} 
              totalQuests={quests.length}
              skin={currentSkin}
              accessory={activeAccessory}
            />
          </div>
        </div>
        <PetNameEditor petName={petName} setPetName={setPetName} />
        {isMinigameActive ? <BasketballMinigame onScore={onScore} /> : <PlayBall />}
      </main>

      <QuickActionBar 
        onJournalOpen={() => setMoodSheetOpen(true)}
        onQuestsOpen={() => setQuestsSheetOpen(true)}
        onShopOpen={() => setCustomizationSheetOpen(true)}
        onFeedPet={handleFeedPet}
        onMinigameToggle={() => setIsMinigameActive(!isMinigameActive)}
        isMinigameActive={isMinigameActive}
      />

      <MoodCheckInSheet
        isOpen={isMoodSheetOpen}
        onOpenChange={setMoodSheetOpen}
        onLogMood={handleMoodLog}
      />
      <QuestsSheet
        isOpen={isQuestsSheetOpen}
        onOpenChange={setQuestsSheetOpen}
        quests={quests}
        onCompleteQuest={handleCompleteQuest}
        onGenerateQuests={handleGenerateQuests}
      />
      <CustomizationSheet
        isOpen={isCustomizationSheetOpen}
        onOpenChange={setCustomizationSheetOpen}
        currentSkin={currentSkin}
        onSkinChange={handleSkinChange}
        currentAccessory={activeAccessory}
        onAccessoryChange={handleAccessoryChange}
      />
    </div>
  );
}
