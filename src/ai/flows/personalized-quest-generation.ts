'use server';

/**
 * @fileOverview A personalized quest generation AI agent.
 *
 * - generatePersonalizedQuests - A function that handles the generation of personalized daily quests.
 * - GeneratePersonalizedQuestsInput - The input type for the generatePersonalizedQuests function.
 * - GeneratePersonalizedQuestsOutput - The return type for the generatePersonalizedQuests function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePersonalizedQuestsInputSchema = z.object({
  timeOfDay: z
    .string()
    .describe("The current time of day (e.g., 'morning', 'afternoon', 'evening')."),
  userMood: z
    .string()
    .describe("The user's current mood (e.g., 'happy', 'stressed', 'neutral')."),
});
export type GeneratePersonalizedQuestsInput = z.infer<typeof GeneratePersonalizedQuestsInputSchema>;

const GeneratePersonalizedQuestsOutputSchema = z.object({
  quests: z
    .array(z.string())
    .describe('A list of personalized daily quest suggestions.'),
});
export type GeneratePersonalizedQuestsOutput = z.infer<typeof GeneratePersonalizedQuestsOutputSchema>;

export async function generatePersonalizedQuests(
  input: GeneratePersonalizedQuestsInput
): Promise<GeneratePersonalizedQuestsOutput> {
  return generatePersonalizedQuestsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generatePersonalizedQuestsPrompt',
  input: {schema: GeneratePersonalizedQuestsInputSchema},
  output: {schema: GeneratePersonalizedQuestsOutputSchema},
  prompt: `You are a helpful self-care assistant. Based on the time of day and the user's current mood, suggest three personalized daily quests to improve their well-being.

Time of Day: {{{timeOfDay}}}
User Mood: {{{userMood}}}

Quests:`,
});

const generatePersonalizedQuestsFlow = ai.defineFlow(
  {
    name: 'generatePersonalizedQuestsFlow',
    inputSchema: GeneratePersonalizedQuestsInputSchema,
    outputSchema: GeneratePersonalizedQuestsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
