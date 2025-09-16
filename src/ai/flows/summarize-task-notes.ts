// Summarize the notes and attachments added to a job by a technician.

'use server';

/**
 * @fileOverview Summarizes technician notes and attachments for a job.
 *
 * - summarizeTaskNotes - A function that summarizes task notes.
 * - SummarizeTaskNotesInput - The input type for the summarizeTaskNotes function.
 * - SummarizeTaskNotesOutput - The return type for the summarizeTaskNotes function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeTaskNotesInputSchema = z.object({
  notes: z.string().describe('The notes added by the technician.'),
  attachments: z.array(z.string()).describe('The URLs of the attachments added by the technician.'),
});
export type SummarizeTaskNotesInput = z.infer<typeof SummarizeTaskNotesInputSchema>;

const SummarizeTaskNotesOutputSchema = z.object({
  summary: z.string().describe('A summary of the notes and attachments.'),
  progress: z.string().describe('The progress of the summarization.'),
});
export type SummarizeTaskNotesOutput = z.infer<typeof SummarizeTaskNotesOutputSchema>;

export async function summarizeTaskNotes(input: SummarizeTaskNotesInput): Promise<SummarizeTaskNotesOutput> {
  return summarizeTaskNotesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeTaskNotesPrompt',
  input: {schema: SummarizeTaskNotesInputSchema},
  output: {schema: SummarizeTaskNotesOutputSchema},
  prompt: `You are a dispatcher reviewing a technician's job notes and attachments. Provide a concise summary.

Notes: {{{notes}}}
Attachments: {{#each attachments}}{{{this}}} {{/each}}

Summary:`,
});

const summarizeTaskNotesFlow = ai.defineFlow(
  {
    name: 'summarizeTaskNotesFlow',
    inputSchema: SummarizeTaskNotesInputSchema,
    outputSchema: SummarizeTaskNotesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return {
      ...output!,
      progress: 'Generated a summary of technician notes and attachments.',
    };
  }
);
