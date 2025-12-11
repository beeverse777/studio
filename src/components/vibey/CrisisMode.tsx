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
import { Progress } from '@/components/ui/progress';

const RELAXATION_DURATION = 5 * 60 * 1000; // 5 minutes

const CrisisMode = () => {
  const [breathText, setBreathText] = useState('Breathe in...');
  const [isOpen, setIsOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let breathInterval: NodeJS.Timeout;
    let progressInterval: NodeJS.Timeout;
    let closeTimeout: NodeJS.Timeout;

    if (isOpen) {
      setBreathText('Breathe in...');
      setProgress(0);
      
      breathInterval = setInterval(() => {
        setBreathText(prev => (prev === 'Breathe in...' ? 'Breathe out...' : 'Breathe in...'));
      }, 5000);

      const startTime = Date.now();
      progressInterval = setInterval(() => {
        const elapsedTime = Date.now() - startTime;
        const newProgress = Math.min(100, (elapsedTime / RELAXATION_DURATION) * 100);
        setProgress(newProgress);
      }, 1000);

      closeTimeout = setTimeout(() => {
        setIsOpen(false);
      }, RELAXATION_DURATION);

    }
    return () => {
      clearInterval(breathInterval);
      clearInterval(progressInterval);
      clearTimeout(closeTimeout);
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
        <div className="absolute bottom-24 w-full px-8">
          <Progress value={progress} className="w-full h-2"/>
          <p className="text-center text-xs text-muted-foreground mt-2">5-minute relaxation session</p>
        </div>
        <DialogClose asChild>
          <Button variant="outline" className="absolute bottom-8 rounded-full">Close</Button>
        </DialogClose>
      </DialogContent>
    </Dialog>
  );
};

export default CrisisMode;
