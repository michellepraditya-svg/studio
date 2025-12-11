"use server";

import { generateCompatibilityAnalysis, type CompatibilityAnalysisInput } from "@/ai/flows/generate-compatibility-analysis";

export async function getCompatibilityAnalysis(input: CompatibilityAnalysisInput) {
    return await generateCompatibilityAnalysis(input);
}
