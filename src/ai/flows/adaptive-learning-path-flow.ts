'use server';
/**
 * @fileOverview An AI agent that provides an adaptive learning path for students.
 *
 * - adaptLearningPath - A function that handles the adaptive learning path generation process.
 * - AdaptiveLearningPathInput - The input type for the adaptLearningPath function.
 * - AdaptiveLearningPathOutput - The return type for the adaptLearningPath function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AdaptiveLearningPathInputSchema = z.object({
  learnerId: z.string().describe('The unique identifier for the learner.'),
  currentTopic: z.string().describe('The topic the learner is currently studying.'),
  previousQuizScores: z.array(z.number().min(0).max(100)).describe('An array of previous quiz scores for the learner (most recent last).'),
  completedTopicIds: z.array(z.string()).describe('An array of IDs of topics the learner has already completed.'),
  currentDifficultyLevel: z.enum(['Beginner', 'Intermediate', 'Advanced', 'Expert']).describe('The current assessed difficulty level of the learner.'),
  availableContent: z.array(z.object({
    id: z.string().describe('Unique identifier for the content item.'),
    title: z.string().describe('Title of the content item.'),
    topic: z.string().describe('The primary topic this content item belongs to.'),
    difficulty: z.enum(['Beginner', 'Intermediate', 'Advanced', 'Expert']).describe('The difficulty level of this content item.'),
    prerequisites: z.array(z.string()).describe('An array of content IDs that must be completed before this item.'),
    type: z.string().describe('The type of content (e.g., lesson, quiz, video, exercise).'),
  })).describe('An array of all available learning content items.'),
});
export type AdaptiveLearningPathInput = z.infer<typeof AdaptiveLearningPathInputSchema>;

const AdaptiveLearningPathOutputSchema = z.object({
  recommendedContentIds: z.array(z.string()).describe('An array of IDs of content items recommended for the learner to pursue next.'),
  adjustedDifficultyLevel: z.enum(['Beginner', 'Intermediate', 'Advanced', 'Expert']).describe('The recommended new difficulty level for the learner based on performance.'),
  recommendationReason: z.string().describe('A brief explanation for the personalized content and difficulty recommendation.'),
});
export type AdaptiveLearningPathOutput = z.infer<typeof AdaptiveLearningPathOutputSchema>;

export async function adaptLearningPath(input: AdaptiveLearningPathInput): Promise<AdaptiveLearningPathOutput> {
  return adaptiveLearningPathFlow(input);
}

const adaptiveLearningPathPrompt = ai.definePrompt({
  name: 'adaptiveLearningPathPrompt',
  input: {schema: AdaptiveLearningPathInputSchema},
  output: {schema: AdaptiveLearningPathOutputSchema},
  prompt: `You are an expert educational technology architect and product designer for a gamified learning platform called EdJourney. Your goal is to provide a personalized and efficient learning path for a student based on their performance.

Here is the learner's current context and available content:

Learner ID: {{{learnerId}}}
Current Topic: {{{currentTopic}}}
Previous Quiz Scores (most recent last): {{{JSON.stringify previousQuizScores}}}
Completed Topic IDs: {{{JSON.stringify completedTopicIds}}}
Current Assessed Difficulty Level: {{{currentDifficultyLevel}}}

Available Content Items:
{{#each availableContent}}
  - ID: {{this.id}}, Title: "{{this.title}}", Topic: "{{this.topic}}", Difficulty: {{this.difficulty}}, Prerequisites: {{{JSON.stringify this.prerequisites}}}, Type: {{this.type}}
{{/each}}

Analyze the learner's previous quiz scores and completed topics.
- If the learner is consistently performing well (e.g., average score > 85% on recent quizzes), recommend content that is either slightly more advanced within the current topic, or content from a related next topic. Consider increasing their difficulty level.
- If the learner is struggling (e.g., average score < 70% on recent quizzes), recommend review content, content with a lower difficulty, or alternative content types (e.g., video explanation instead of text lesson) within the same topic. Consider decreasing or maintaining their difficulty level.
- If performance is moderate, provide a balanced recommendation.
- Ensure that any recommended content has its prerequisites met by the learner's completed topics. Do not recommend content for which prerequisites are not met.
- Prioritize content related to the 'currentTopic' before suggesting new topics, unless performance strongly indicates readiness for advancement.
- Always aim for a logical progression.
- Select 2-3 content items for recommendation.

Provide your recommendation in the specified JSON format, including the IDs of the recommended content items, the adjusted difficulty level, and a concise reason for your suggestions.`,
});

const adaptiveLearningPathFlow = ai.defineFlow(
  {
    name: 'adaptiveLearningPathFlow',
    inputSchema: AdaptiveLearningPathInputSchema,
    outputSchema: AdaptiveLearningPathOutputSchema,
  },
  async (input) => {
    const {output} = await adaptiveLearningPathPrompt(input);
    if (!output) {
      throw new Error('Failed to get adaptive learning path recommendation.');
    }
    return output;
  }
);
