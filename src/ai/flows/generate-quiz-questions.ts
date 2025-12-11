'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating a personalized quiz based on a K-pop idol's personality.
 *
 * - `generateQuizQuestions`: A function that takes idol information and generates a set of quiz questions.
 * - `QuizGenerationInput`: The input type for the `generateQuizQuestions` function.
 * - `QuizGenerationOutput`: The output type for the `generateQuizQuestions` function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const QuizGenerationInputSchema = z.object({
  idolName: z.string().describe('The name of the K-pop idol.'),
  idolGroup: z.string().describe("The K-pop group the idol belongs to."),
  idolPersonality: z.string().describe("A summary of the K-pop idol's personality traits."),
});
export type QuizGenerationInput = z.infer<typeof QuizGenerationInputSchema>;

const QuizQuestionSchema = z.object({
  id: z.number(),
  question: z.string(),
  type: z.enum(['multiple-choice', 'slider']),
  options: z.optional(z.array(z.object({
    text: z.string(),
    value: z.string(),
  }))),
  sliderLabels: z.optional(z.object({
    min: z.string(),
    max: z.string(),
  })),
  key: z.string(),
});

const QuizGenerationOutputSchema = z.object({
  questions: z.array(QuizQuestionSchema),
});
export type QuizGenerationOutput = z.infer<typeof QuizGenerationOutputSchema>;

export async function generateQuizQuestions(
  input: QuizGenerationInput
): Promise<QuizGenerationOutput> {
  return quizGenerationFlow(input);
}

const quizGenerationPrompt = ai.definePrompt({
  name: 'quizGenerationPrompt',
  input: { schema: QuizGenerationInputSchema },
  output: { schema: QuizGenerationOutputSchema },
  prompt: `You are an AI assistant tasked with creating a 5-question personality quiz. This quiz is designed to determine a user's compatibility with a K-pop idol.

  The questions should be engaging and relevant to the idol's known personality traits, hobbies, and preferences. The goal is to create questions that help reveal aspects of the user's personality that would align (or clash) with the idol.

  Generate a mix of question types:
  - 3 multiple-choice questions with 4 distinct options each.
  - 2 slider questions.

  For each question, provide a unique 'key' for tracking the answer.

  Idol Information:
  - Name: {{{idolName}}}
  - Group: {{{idolGroup}}}
  - Personality: {{{idolPersonality}}}

  Generate exactly 5 questions.
  `,
});

const quizGenerationFlow = ai.defineFlow(
  {
    name: 'quizGenerationFlow',
    inputSchema: QuizGenerationInputSchema,
    outputSchema: QuizGenerationOutputSchema,
  },
  async (input) => {
    const { output } = await quizGenerationPrompt(input);
    return output!;
  }
);