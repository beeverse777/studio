'use client';

import { useState } from 'react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetFooter } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { cn } from '@/lib/utils';
import type { Mood } from '@/app/page';

interface MoodCheckInSheetProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onLogMood: (mood: Mood) => void;
}

const moodOptions: { mood: Mood; emoji: string; color: string }[] = [
  { mood: 'happy', emoji: '😊', color: 'bg-green-200 border-green-400' },
  { mood: 'sad', emoji: '😔', color: 'bg-blue-200 border-blue-400' },
  { mood: 'angry', emoji: '😠', color: 'bg-red-200 border-red-400' },
  { mood: 'anxious', emoji: '😟', color: 'bg-yellow-200 border-yellow-400' },
  { mood: 'neutral', emoji: '😐', color: 'bg-gray-200 border-gray-400' },
];

const MoodCheckInSheet = ({ isOpen, onOpenChange, onLogMood }: MoodCheckInSheetProps) => {
  const [selectedMood, setSelectedMood] = useState<Mood | null>(null);

  const handleSubmit = () => {
    if (selectedMood) {
      onLogMood(selectedMood);
      setSelectedMood(null);
    }
  };

  return (
    <Sheet open={isOpen} onOpenChange={onOpenChange}>
      <SheetContent side="bottom" className="rounded-t-2xl">
        <SheetHeader className="text-center">
          <SheetTitle>How is your Vibey feeling?</SheetTitle>
          <SheetDescription>Select a mood to check in.</SheetDescription>
        </SheetHeader>
        <div className="py-8">
          <div className="flex justify-center gap-2 md:gap-4">
            {moodOptions.map(({ mood, emoji, color }) => (
              <button
                key={mood}
                onClick={() => setSelectedMood(mood)}
                className={cn(
                  'w-16 h-16 md:w-20 md:h-20 rounded-full border-2 text-4xl flex items-center justify-center transition-all duration-200',
                  color,
                  selectedMood === mood
                    ? 'ring-4 ring-primary/50 scale-110'
                    : 'hover:scale-105'
                )}
                aria-label={mood}
              >
                {emoji}
              </button>
            ))}
          </div>
          <Textarea
            placeholder="What made your Vibey feel this way? (Optional)"
            className="mt-8 bg-background"
          />
        </div>
        <SheetFooter>
          <Button
            onClick={handleSubmit}
            disabled={!selectedMood}
            className="w-full"
            size="lg"
          >
            Log Mood
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
};

export default MoodCheckInSheet;
