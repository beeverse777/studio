'use client';

import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog";
import { Button } from '@/components/ui/button';
import LifeRaftIcon from '@/components/icons/LifeRaftIcon';

const CrisisMode = () => {
  const [breathText, setBreathText] = useState('Breathe in...');
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isOpen) {
      setBreathText('Breathe in...');
      interval = setInterval(() => {
        setBreathText(prev => (prev === 'Breathe in...' ? 'Breathe out...' : 'Breathe in...'));
      }, 5000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isOpen]);

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon" className="rounded-full w-12 h-12 bg-secondary/50 hover:bg-secondary">
          <LifeRaftIcon className="h-6 w-6 text-secondary-foreground" />
          <span className="sr-only">Crisis Mode</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="w-screen h-screen max-w-full max-h-full bg-background/95 backdrop-blur-md border-none flex flex-col items-center justify-center p-0">
        <div className="flex flex-col items-center justify-center gap-12">
          <div className="relative w-48 h-48 md:w-64 md:h-64">
            <div className="absolute inset-0 bg-primary/20 rounded-full animate-breath-guide" />
            <div className="absolute inset-2 bg-primary/30 rounded-full animate-breath-guide" style={{ animationDelay: '0.2s' }} />
            <div className="absolute inset-4 bg-primary/40 rounded-full animate-breath-guide" style={{ animationDelay: '0.4s' }} />
          </div>
          <p className="text-2xl md:text-3xl font-medium text-foreground/80 tracking-wider">
            {breathText}
          </p>
        </div>
        <DialogClose asChild>
          <Button variant="outline" className="absolute bottom-8 rounded-full">Close</Button>
        </DialogClose>
      </DialogContent>
    </Dialog>
  );
};

export default CrisisMode;
