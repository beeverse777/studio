'use client';

import { Button } from '@/components/ui/button';
import HeartIcon from '@/components/icons/HeartIcon';
import StarIcon from '@/components/icons/StarIcon';
import CoinIcon from '@/components/icons/CoinIcon';
import CookieIcon from '@/components/icons/CookieIcon';
import BasketballIcon from '@/components/icons/BasketballIcon';
import { cn } from '@/lib/utils';

interface QuickActionBarProps {
    onJournalOpen: () => void;
    onQuestsOpen: () => void;
    onShopOpen: () => void;
    onFeedPet: () => void;
    onMinigameToggle: () => void;
    isMinigameActive: boolean;
}

const QuickActionBar = ({ onJournalOpen, onQuestsOpen, onShopOpen, onFeedPet, onMinigameToggle, isMinigameActive }: QuickActionBarProps) => {
    return (
        <footer className="fixed bottom-0 left-0 right-0 p-4 flex justify-center z-10">
            <div className="flex items-center justify-around gap-2 bg-card/80 backdrop-blur-sm p-2 rounded-full border shadow-lg">
                <Button variant="ghost" size="icon" className="w-14 h-14 rounded-full" onClick={onJournalOpen} aria-label="Mood Check-in">
                    <HeartIcon className="w-7 h-7 text-primary" />
                </Button>
                <Button variant="ghost" size="icon" className="w-14 h-14 rounded-full" onClick={onQuestsOpen} aria-label="Daily Quests">
                    <StarIcon className="w-7 h-7 text-primary" />
                </Button>
                <Button variant="ghost" size="icon" className="w-14 h-14 rounded-full" onClick={onFeedPet} aria-label="Feed Pet">
                    <CookieIcon className="w-7 h-7 text-primary" />
                </Button>
                 <Button
                    variant="ghost"
                    size="icon"
                    className={cn("w-14 h-14 rounded-full transition-colors", isMinigameActive && "bg-primary/20")}
                    onClick={onMinigameToggle}
                    aria-label="Toggle Minigame"
                >
                    <BasketballIcon className="w-7 h-7 text-primary" />
                </Button>
                <Button variant="ghost" size="icon" className="w-14 h-14 rounded-full" onClick={onShopOpen} aria-label="Customize Pet">
                    <CoinIcon className="w-7 h-7 text-primary" />
                </Button>
            </div>
        </footer>
    );
};

export default QuickActionBar;
