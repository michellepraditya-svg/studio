"use server";

import { generateQuizQuestions, type QuizGenerationInput } from "@/ai/flows/generate-quiz-questions";

export async function getQuizQuestions(input: QuizGenerationInput) {
    return await generateQuizQuestions(input);
}