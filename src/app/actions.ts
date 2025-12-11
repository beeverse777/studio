// src/app/actions.ts
'use server';

import { generatePersonalizedQuests } from '@/ai/flows/personalized-quest-generation';
import type { Mood } from '@/app/page';

export async function getNewQuestsAction(mood: Mood) {
  const date = new Date();
  const hours = date.getHours();
  let timeOfDay: 'morning' | 'afternoon' | 'evening' = 'morning';
  if (hours >= 12 && hours < 18) {
    timeOfDay = 'afternoon';
  } else if (hours >= 18) {
    timeOfDay = 'evening';
  }

  try {
    const result = await generatePersonalizedQuests({
      timeOfDay,
      userMood: mood,
    });
    // The AI sometimes returns more than 3, let's ensure we only take 3.
    return result.quests.slice(0, 3);
  } catch (error) {
    console.error('Error generating quests:', error);
    return ['Take a deep breath.', 'Drink a glass of water.', 'Stretch for a minute.'];
  }
}
