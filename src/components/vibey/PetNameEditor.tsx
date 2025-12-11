'use client';

import { useState } from 'react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Pencil } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface PetNameEditorProps {
  petName: string;
  setPetName: (name: string) => void;
}

const PetNameEditor = ({ petName, setPetName }: PetNameEditorProps) => {
  const [name, setName] = useState(petName);
  const [isOpen, setIsOpen] = useState(false);
  const { toast } = useToast();

  const handleSave = () => {
    if (name.trim()) {
      setPetName(name.trim());
      setIsOpen(false);
      toast({
        title: 'Name Changed!',
        description: `Your pet is now named ${name.trim()}.`,
      });
    }
  };

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <button className="flex items-center gap-2 text-2xl font-semibold text-foreground/80 hover:text-foreground transition-colors mt-4">
          <span>{petName}</span>
          <Pencil className="w-5 h-5 opacity-50" />
        </button>
      </PopoverTrigger>
      <PopoverContent className="w-80">
        <div className="grid gap-4">
          <div className="space-y-2">
            <h4 className="font-medium leading-none">Rename your pet</h4>
            <p className="text-sm text-muted-foreground">
              Give your Vibey a new name!
            </p>
          </div>
          <div className="grid gap-2">
            <Input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter new name"
            />
            <Button onClick={handleSave}>Save Name</Button>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
};

export default PetNameEditor;
