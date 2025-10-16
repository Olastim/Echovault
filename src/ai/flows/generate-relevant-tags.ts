'use server';

/**
 * @fileOverview An AI agent for generating relevant tags for social media posts.
 *
 * - generateRelevantTags - A function that generates relevant tags for a given post.
 * - GenerateRelevantTagsInput - The input type for the generateRelevantTags function.
 * - GenerateRelevantTagsOutput - The return type for the generateRelevantTags function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateRelevantTagsInputSchema = z.object({
  postContent: z.string().describe('The content of the social media post.'),
});
export type GenerateRelevantTagsInput = z.infer<typeof GenerateRelevantTagsInputSchema>;

const GenerateRelevantTagsOutputSchema = z.object({
  tags: z.array(z.string()).describe('An array of relevant tags for the post.'),
});
export type GenerateRelevantTagsOutput = z.infer<typeof GenerateRelevantTagsOutputSchema>;

export async function generateRelevantTags(
  input: GenerateRelevantTagsInput
): Promise<GenerateRelevantTagsOutput> {
  return generateRelevantTagsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateRelevantTagsPrompt',
  input: {schema: GenerateRelevantTagsInputSchema},
  output: {schema: GenerateRelevantTagsOutputSchema},
  prompt: `You are a social media expert. Generate relevant tags for the following post content:

Post Content: {{{postContent}}}

Tags (comma separated):`,
});

const generateRelevantTagsFlow = ai.defineFlow(
  {
    name: 'generateRelevantTagsFlow',
    inputSchema: GenerateRelevantTagsInputSchema,
    outputSchema: GenerateRelevantTagsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    // Split the comma separated tags into an array
    const tags = output!.tags;
    return {tags: tags};
  }
);
