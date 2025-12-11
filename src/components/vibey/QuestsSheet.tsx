'use client';

import { Checkbox } from "@/components/ui/checkbox";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetFooter } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import type { Quest } from '@/app/page';
import { cn } from "@/lib/utils";

interface QuestsSheetProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  quests: Quest[];
  onCompleteQuest: (id: number) => void;
  onGenerateQuests: () => Promise<void>;
}

const QuestsSheet = ({ isOpen, onOpenChange, quests, onCompleteQuest, onGenerateQuests }: QuestsSheetProps) => {
  return (
    <Sheet open={isOpen} onOpenChange={onOpenChange}>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Daily Quests</SheetTitle>
          <SheetDescription>Complete tasks to boost your Happiness Level.</SheetDescription>
        </SheetHeader>
        <ScrollArea className="h-[calc(100%-12rem)] my-4 pr-4">
          <div className="space-y-4">
            {quests.map(quest => (
              <div
                key={quest.id}
                className={cn(
                  "flex items-center space-x-3 p-4 rounded-lg border bg-background transition-all",
                  quest.completed && "bg-green-100 dark:bg-green-900/30 border-green-300 dark:border-green-800"
                )}
              >
                <Checkbox
                  id={`quest-${quest.id}`}
                  checked={quest.completed}
                  onCheckedChange={() => onCompleteQuest(quest.id)}
                  className="w-6 h-6"
                  disabled={quest.completed}
                />
                <label
                  htmlFor={`quest-${quest.id}`}
                  className={cn(
                    "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 flex-1",
                    quest.completed && "line-through text-muted-foreground"
                  )}
                >
                  {quest.text}
                </label>
              </div>
            ))}
          </div>
        </ScrollArea>
        <SheetFooter>
            <Button onClick={onGenerateQuests} className="w-full">Generate New Quests</Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
};

export default QuestsSheet;
