'use server';
/**
 * @fileOverview An AI tutor assistant that provides explanations and step-by-step guidance for difficult concepts.
 *
 * - aiTutorAssistant - A function that handles the AI tutor assistant process.
 * - AITutorAssistantInput - The input type for the aiTutorAssistant function.
 * - AITutorAssistantOutput - The return type for the aiTutorAssistant function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AITutorAssistantInputSchema = z.object({
  concept: z.string().describe('The specific concept the learner is struggling with.'),
  context: z.string().optional().describe('Any additional context or previous attempts from the learner.'),
});
export type AITutorAssistantInput = z.infer<typeof AITutorAssistantInputSchema>;

const AITutorAssistantOutputSchema = z.object({
  explanation: z.string().describe('A clear and concise explanation of the concept.'),
  stepByStepGuidance: z.array(z.string()).describe('An array of steps for understanding the concept or solving related problems.'),
  commonMistakes: z.string().optional().describe('Common misconceptions or errors related to the concept.'),
  furtherResources: z.string().optional().describe('Suggestions for further learning (e.g., topics to explore, practice problems).'),
});
export type AITutorAssistantOutput = z.infer<typeof AITutorAssistantOutputSchema>;

export async function aiTutorAssistant(input: AITutorAssistantInput): Promise<AITutorAssistantOutput> {
  return aiTutorAssistantFlow(input);
}

const aiTutorAssistantPrompt = ai.definePrompt({
  name: 'aiTutorAssistantPrompt',
  input: { schema: AITutorAssistantInputSchema },
  output: { schema: AITutorAssistantOutputSchema },
  prompt: `You are an expert educational AI tutor assistant dedicated to helping learners understand difficult concepts. Your goal is to provide clear, concise explanations and step-by-step guidance.

Based on the following input, provide an explanation, step-by-step guidance, common mistakes, and further resources related to the concept.

Concept: {{{concept}}}
{{#if context}}Context: {{{context}}}{{/if}}

Explanation should be easy to understand. Step-by-step guidance should break down how to approach or understand the concept effectively. Common mistakes should highlight typical pitfalls. Further resources should suggest next steps for deeper learning.`,
});

const aiTutorAssistantFlow = ai.defineFlow(
  {
    name: 'aiTutorAssistantFlow',
    inputSchema: AITutorAssistantInputSchema,
    outputSchema: AITutorAssistantOutputSchema,
  },
  async (input) => {
    const { output } = await aiTutorAssistantPrompt(input);
    return output!;
  }
);
