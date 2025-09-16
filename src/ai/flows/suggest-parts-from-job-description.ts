'use server';
/**
 * @fileOverview This file defines a Genkit flow for suggesting parts and materials needed for a job based on the job description.
 *
 * - suggestParts - An async function that takes a job description as input and returns a list of suggested parts and materials.
 * - SuggestPartsInput - The input type for the suggestParts function, which is a job description string.
 * - SuggestPartsOutput - The output type for the suggestParts function, which is a list of suggested parts and materials.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestPartsInputSchema = z.object({
  jobDescription: z
    .string()
    .describe('The description of the job for which parts are needed.'),
});
export type SuggestPartsInput = z.infer<typeof SuggestPartsInputSchema>;

const SuggestPartsOutputSchema = z.object({
  suggestedParts: z
    .array(z.string())
    .describe('A list of suggested parts and materials for the job.'),
});
export type SuggestPartsOutput = z.infer<typeof SuggestPartsOutputSchema>;

export async function suggestParts(input: SuggestPartsInput): Promise<SuggestPartsOutput> {
  return suggestPartsFlow(input);
}

const suggestPartsPrompt = ai.definePrompt({
  name: 'suggestPartsPrompt',
  input: {schema: SuggestPartsInputSchema},
  output: {schema: SuggestPartsOutputSchema},
  prompt: `You are a field service expert. Based on the following job description, suggest a list of parts and materials that might be needed to complete the job. Return the parts and materials as a JSON array of strings.

Job Description: {{{jobDescription}}}`,
});

const suggestPartsFlow = ai.defineFlow(
  {
    name: 'suggestPartsFlow',
    inputSchema: SuggestPartsInputSchema,
    outputSchema: SuggestPartsOutputSchema,
  },
  async input => {
    const {output} = await suggestPartsPrompt(input);
    return output!;
  }
);
