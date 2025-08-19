'use server';

/**
 * @fileOverview An AI agent to generate chess puzzles for beginner chess students.
 *
 * - generateChessPuzzle - A function that handles the chess puzzle generation process.
 * - GenerateChessPuzzleInput - The input type for the generateChessPuzzle function.
 * - GenerateChessPuzzleOutput - The return type for the generateChessPuzzle function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateChessPuzzleInputSchema = z.object({
  lessonConcept: z
    .string()
    .describe('The chess concept taught in the current lesson.'),
  skillLevel: z.enum(['beginner', 'intermediate', 'advanced']).describe('The skill level of the user.'),
});
export type GenerateChessPuzzleInput = z.infer<typeof GenerateChessPuzzleInputSchema>;

const GenerateChessPuzzleOutputSchema = z.object({
  puzzleFen: z.string().describe('A FEN string representing the chess puzzle.'),
  solutionMoves: z.array(z.string()).describe('An array of moves representing the solution to the puzzle.'),
  explanation: z.string().describe('An explanation of the solution and the chess concept applied.'),
});
export type GenerateChessPuzzleOutput = z.infer<typeof GenerateChessPuzzleOutputSchema>;

export async function generateChessPuzzle(input: GenerateChessPuzzleInput): Promise<GenerateChessPuzzleOutput> {
  return generateChessPuzzleFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateChessPuzzlePrompt',
  input: {schema: GenerateChessPuzzleInputSchema},
  output: {schema: GenerateChessPuzzleOutputSchema},
  prompt: `You are an expert chess coach specializing in creating simple chess puzzles for beginners.

You will generate a chess puzzle in FEN notation that reinforces the chess concept taught in the current lesson, tailored to the user's skill level. Provide the solution moves and a clear explanation of the solution.

Lesson Concept: {{{lessonConcept}}}
Skill Level: {{{skillLevel}}}

Ensure that the puzzle is appropriate for the specified skill level, focusing on the lesson concept.

Output the puzzle in the following format:
{
  "puzzleFen": "<FEN string>",
  "solutionMoves": ["move1", "move2", ...],
  "explanation": "Explanation of the solution and chess concept."
}
`,
});

const generateChessPuzzleFlow = ai.defineFlow(
  {
    name: 'generateChessPuzzleFlow',
    inputSchema: GenerateChessPuzzleInputSchema,
    outputSchema: GenerateChessPuzzleOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
