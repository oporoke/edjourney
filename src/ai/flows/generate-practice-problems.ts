'use server';
/**
 * @fileOverview This file implements a Genkit flow for generating personalized practice problems and quizzes.
 *
 * - generatePracticeProblems - A function that generates practice problems based on learning material.
 * - GeneratePracticeProblemsInput - The input type for the generatePracticeProblems function.
 * - GeneratePracticeProblemsOutput - The return type for the generatePracticeProblems function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GeneratePracticeProblemsInputSchema = z.object({
  learningMaterial: z.string().describe('The learning material (text content) on which to base the problems.'),
  numberOfProblems: z.number().int().min(1).max(20).describe('The desired number of practice problems or quiz questions (between 1 and 20).'),
  difficultyLevel: z.enum(['easy', 'medium', 'hard']).describe('The desired difficulty level for the problems.'),
  problemTypes: z.array(z.enum(['multiple-choice', 'fill-in-the-blank', 'open-ended'])).describe('An array of desired problem types (e.g., multiple-choice, fill-in-the-blank, open-ended).'),
});
export type GeneratePracticeProblemsInput = z.infer<typeof GeneratePracticeProblemsInputSchema>;

const ProblemSchema = z.object({
  question: z.string().describe('The question for the problem.'),
  type: z.enum(['multiple-choice', 'fill-in-the-blank', 'open-ended']).describe('The type of the problem.'),
  answer: z.string().describe('The correct answer to the problem.'),
  options: z.array(z.string()).max(4).optional().describe('For multiple-choice questions, an array of 4 possible options, including the correct answer.'),
});

const GeneratePracticeProblemsOutputSchema = z.object({
  problems: z.array(ProblemSchema).describe('An array of generated practice problems or quiz questions.'),
});
export type GeneratePracticeProblemsOutput = z.infer<typeof GeneratePracticeProblemsOutputSchema>;

export async function generatePracticeProblems(input: GeneratePracticeProblemsInput): Promise<GeneratePracticeProblemsOutput> {
  return generatePracticeProblemsFlow(input);
}

const generatePracticeProblemsPrompt = ai.definePrompt({
  name: 'generatePracticeProblemsPrompt',
  input: { schema: GeneratePracticeProblemsInputSchema },
  output: { schema: GeneratePracticeProblemsOutputSchema },
  prompt: `You are an expert educational assessment generator. Your task is to create a set of personalized practice problems or quiz questions based on the provided learning material.

**Learning Material:**
{{{learningMaterial}}}

**Instructions:**
1.  Generate exactly {{numberOfProblems}} problems.
2.  Ensure the difficulty level is {{difficultyLevel}}.
3.  Include problems of the following types: {{#each problemTypes}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}.
    *   For 'multiple-choice' questions, provide 4 distinct options, with one clearly correct answer. The 'answer' field should contain the correct option string.
    *   For 'fill-in-the-blank' questions, indicate the blank with '___'. The 'answer' field should contain the word or phrase that fills the blank.
    *   For 'open-ended' questions, provide a clear question and a concise correct answer.
4.  The generated problems must be directly relevant to the learning material provided.
5.  Return the problems in a JSON array format matching the following schema exactly. Do not include any additional text or formatting outside the JSON.

```json
{{jsonSchema GeneratePracticeProblemsOutputSchema}}
```
`,
});

const generatePracticeProblemsFlow = ai.defineFlow(
  {
    name: 'generatePracticeProblemsFlow',
    inputSchema: GeneratePracticeProblemsInputSchema,
    outputSchema: GeneratePracticeProblemsOutputSchema,
  },
  async (input) => {
    const { output } = await generatePracticeProblemsPrompt(input);
    return output!;
  }
);
