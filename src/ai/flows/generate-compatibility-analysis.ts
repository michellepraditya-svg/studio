'use server';

/**
 * @fileOverview This file defines a Genkit flow for analyzing the compatibility between a user's personality and a selected K-pop idol's personality.
 *
 * - `generateCompatibilityAnalysis`: A function that takes user quiz responses and idol information to generate a compatibility analysis.
 * - `CompatibilityAnalysisInput`: The input type for the `generateCompatibilityAnalysis` function.
 * - `CompatibilityAnalysisOutput`: The output type for the `generateCompatibilityAnalysis` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CompatibilityAnalysisInputSchema = z.object({
  userPersonality: z
    .string()
    .describe('A summary of the user\u2019s personality traits based on their quiz responses.'),
  idolName: z.string().describe('The name of the selected K-pop idol.'),
  idolPersonality: z
    .string()
    .describe('A summary of the K-pop idol\u2019s personality traits.'),
});
export type CompatibilityAnalysisInput = z.infer<typeof CompatibilityAnalysisInputSchema>;

const CompatibilityAnalysisOutputSchema = z.object({
  compatibilityScore: z
    .number()
    .describe(
      'A numerical score (0-100) indicating the overall compatibility between the user and the idol.'
    ),
  analysis: z.string().describe('A detailed analysis of the personality matches and differences.'),
  spark: z.string().describe('A description of the spark between the user and the idol.'),
  friction: z.string().describe('A description of the friction between the user and the idol.'),
});
export type CompatibilityAnalysisOutput = z.infer<typeof CompatibilityAnalysisOutputSchema>;

export async function generateCompatibilityAnalysis(
  input: CompatibilityAnalysisInput
): Promise<CompatibilityAnalysisOutput> {
  return compatibilityAnalysisFlow(input);
}

const compatibilityAnalysisPrompt = ai.definePrompt({
  name: 'compatibilityAnalysisPrompt',
  input: {schema: CompatibilityAnalysisInputSchema},
  output: {schema: CompatibilityAnalysisOutputSchema},
  prompt: `You are an AI assistant specializing in analyzing personality compatibility between a user and a K-pop idol.

  Given the user's personality and the idol's personality, generate a compatibility score, an analysis of their personality matches and differences, a description of the spark between them, and a description of the friction between them.

  User Personality: {{{userPersonality}}}
  Idol Name: {{{idolName}}}
  Idol Personality: {{{idolPersonality}}}
  `,
});

const compatibilityAnalysisFlow = ai.defineFlow(
  {
    name: 'compatibilityAnalysisFlow',
    inputSchema: CompatibilityAnalysisInputSchema,
    outputSchema: CompatibilityAnalysisOutputSchema,
  },
  async input => {
    const {output} = await compatibilityAnalysisPrompt(input);
    return output!;
  }
);
