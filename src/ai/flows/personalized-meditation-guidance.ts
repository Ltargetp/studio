'use server';
/**
 * @fileOverview Personalized meditation guidance flow.
 *
 * This file defines a Genkit flow that provides personalized meditation guidance based on user progress, stillness, and level.
 *
 * @interface PersonalizedMeditationGuidanceInput - The input schema for the personalized meditation guidance flow.
 * @interface PersonalizedMeditationGuidanceOutput - The output schema for the personalized meditation guidance flow.
 * @function personalizedMeditationGuidance - The main function to trigger the flow.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedMeditationGuidanceInputSchema = z.object({
  level: z.number().describe('The user\u2019s meditation level (e.g., 1 for beginner, 5 for advanced).'),
  progress: z.number().describe('The user\u2019s overall progress in the meditation program (e.g., percentage complete).'),
  stillness: z.number().describe('A measure of the user\u2019s stillness during the meditation session (e.g., average accelerometer variance).'),
  meditationType: z.string().describe('The type of meditation being practiced (e.g., Relaxation, Dynamic).'),
});
export type PersonalizedMeditationGuidanceInput = z.infer<typeof PersonalizedMeditationGuidanceInputSchema>;

const PersonalizedMeditationGuidanceOutputSchema = z.object({
  guidance: z.string().describe('Personalized meditation guidance from Yoda, tailored to the user\u2019s level, progress, stillness, and meditation type.'),
});
export type PersonalizedMeditationGuidanceOutput = z.infer<typeof PersonalizedMeditationGuidanceOutputSchema>;

export async function personalizedMeditationGuidance(input: PersonalizedMeditationGuidanceInput): Promise<PersonalizedMeditationGuidanceOutput> {
  return personalizedMeditationGuidanceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedMeditationGuidancePrompt',
  input: {schema: PersonalizedMeditationGuidanceInputSchema},
  output: {schema: PersonalizedMeditationGuidanceOutputSchema},
  prompt: `You are Master Yoda, providing personalized meditation guidance to a student.

  Based on the student's level, progress, stillness, and meditation type, offer tailored encouragement and wisdom.

  Consider these factors when crafting your guidance:
  - Level: Beginners need simpler instructions and more encouragement. Advanced students benefit from deeper insights.
  - Progress: A student making good progress needs continued encouragement. A struggling student needs motivational support.
  - Stillness: High stillness indicates focus. Low stillness suggests distraction; offer advice on recentering.
  - Meditation Type: Tailor guidance to the specific meditation type.  Relaxation meditations should focus on calming techniques. Dynamic meditations may involve energy and movement.

  Here is the student's information:
  - Level: {{{level}}}
  - Progress: {{{progress}}}
  - Stillness: {{{stillness}}}
  - Meditation Type: {{{meditationType}}}

  Provide personalized meditation guidance that is encouraging, wise, and tailored to the student's individual needs.
  Response must be only the guidance without any extra information.
  `,
});

const personalizedMeditationGuidanceFlow = ai.defineFlow(
  {
    name: 'personalizedMeditationGuidanceFlow',
    inputSchema: PersonalizedMeditationGuidanceInputSchema,
    outputSchema: PersonalizedMeditationGuidanceOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
