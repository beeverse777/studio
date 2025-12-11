'use client';

import { Button } from '@/components/ui/button';
import HeartIcon from '@/components/icons/HeartIcon';
import StarIcon from '@/components/icons/StarIcon';
import CoinIcon from '@/components/icons/CoinIcon';

interface QuickActionBarProps {
    onJournalOpen: () => void;
    onQuestsOpen: () => void;
    onShopOpen: () => void;
}

const QuickActionBar = ({ onJournalOpen, onQuestsOpen, onShopOpen }: QuickActionBarProps) => {
    return (
        <footer className="fixed bottom-0 left-0 right-0 p-4 flex justify-center z-10">
            <div className="flex items-center justify-around gap-4 bg-card/80 backdrop-blur-sm p-2 rounded-full border shadow-lg">
                <Button variant="ghost" size="icon" className="w-16 h-16 rounded-full" onClick={onJournalOpen} aria-label="Mood Check-in">
                    <HeartIcon className="w-8 h-8 text-primary" />
                </Button>
                <Button variant="ghost" size="icon" className="w-16 h-16 rounded-full" onClick={onQuestsOpen} aria-label="Daily Quests">
                    <StarIcon className="w-8 h-8 text-primary" />
                </Button>
                <Button variant="ghost" size="icon" className="w-16 h-16 rounded-full" onClick={onShopOpen} aria-label="Customize Pet">
                    <CoinIcon className="w-8 h-8 text-primary" />
                </Button>
            </div>
        </footer>
    );
};

export default QuickActionBar;
