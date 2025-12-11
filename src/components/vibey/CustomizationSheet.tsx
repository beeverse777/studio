'use client';

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import type { Skin, Accessory } from '@/components/vibey/VibeyPet';

interface CustomizationSheetProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  currentSkin: Skin;
  onSkinChange: (skin: Skin) => void;
  currentAccessory: Accessory;
  onAccessoryChange: (accessory: Accessory) => void;
}

const skins: { id: Skin; name: string }[] = [
  { id: 'default', name: 'Default' },
  { id: 'turtle', name: 'Turtle' },
  { id: 'cat', name: 'Cat' },
  { id: 'bear', name: 'Bear' },
  { id: 'dog', name: 'Dog' },
];

const accessories: { id: Accessory; name: string }[] = [
  { id: 'none', name: 'None' },
  { id: 'hat', name: 'Hat' },
  { id: 'glasses', name: 'Glasses' },
  { id: 'bowtie', name: 'Bowtie' },
];

const CustomizationSheet = ({
  isOpen,
  onOpenChange,
  currentSkin,
  onSkinChange,
  currentAccessory,
  onAccessoryChange,
}: CustomizationSheetProps) => {
  return (
    <Sheet open={isOpen} onOpenChange={onOpenChange}>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Customize Your Pet</SheetTitle>
          <SheetDescription>
            Change your pet's appearance. More options coming soon!
          </SheetDescription>
        </SheetHeader>
        <div className="py-8 space-y-8">
          <div>
            <h3 className="text-lg font-semibold mb-4">Skins</h3>
            <div className="grid grid-cols-2 gap-4">
              {skins.map(skin => (
                <Button
                  key={skin.id}
                  variant={currentSkin === skin.id ? 'default' : 'outline'}
                  onClick={() => onSkinChange(skin.id)}
                  className="h-20 text-lg"
                >
                  {skin.name}
                </Button>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Accessories</h3>
            <div className="grid grid-cols-2 gap-4">
              {accessories.map(acc => (
                <Button
                  key={acc.id}
                  variant={currentAccessory === acc.id ? 'default' : 'outline'}
                  onClick={() => onAccessoryChange(acc.id)}
                  className="h-20 text-lg"
                >
                  {acc.name}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default CustomizationSheet;
