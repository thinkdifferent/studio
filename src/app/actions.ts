"use server";

import { generateChessPuzzle, GenerateChessPuzzleInput } from "@/ai/flows/generate-chess-puzzle";
import { z } from "zod";

const GenerateChessPuzzleInputSchema = z.object({
  lessonConcept: z.string(),
  skillLevel: z.enum(['beginner', 'intermediate', 'advanced']),
});

export async function handleGeneratePuzzle(values: GenerateChessPuzzleInput) {
  const validatedInput = GenerateChessPuzzleInputSchema.safeParse(values);
  if (!validatedInput.success) {
    return { error: "Invalid input." };
  }

  try {
    const puzzle = await generateChessPuzzle(validatedInput.data);
    return { puzzle };
  } catch (e) {
    console.error(e);
    return { error: "Failed to generate puzzle. Please try again." };
  }
}
