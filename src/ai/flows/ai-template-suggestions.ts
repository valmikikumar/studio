'use server';

/**
 * @fileOverview A template suggestion AI agent.
 *
 * - suggestTemplates - A function that suggests templates based on user history.
 * - SuggestTemplatesInput - The input type for the suggestTemplates function.
 * - SuggestTemplatesOutput - The return type for the suggestTemplates function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestTemplatesInputSchema = z.object({
  browsingHistory: z
    .string()
    .describe('The user browsing history, as a string of URLs.'),
  searchQueries: z
    .string()
    .describe('The user search queries, as a string of search terms.'),
});
export type SuggestTemplatesInput = z.infer<typeof SuggestTemplatesInputSchema>;

const SuggestTemplatesOutputSchema = z.object({
  templateSuggestions: z
    .array(z.string())
    .describe('An array of suggested template IDs.'),
});
export type SuggestTemplatesOutput = z.infer<typeof SuggestTemplatesOutputSchema>;

export async function suggestTemplates(input: SuggestTemplatesInput): Promise<SuggestTemplatesOutput> {
  return suggestTemplatesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestTemplatesPrompt',
  input: {schema: SuggestTemplatesInputSchema},
  output: {schema: SuggestTemplatesOutputSchema},
  prompt: `You are an AI assistant that suggests templates to users based on their browsing history and search queries.

  Analyze the user's browsing history and search queries to identify their needs and preferences. Suggest relevant templates that can help them improve their productivity.

  Browsing History: {{{browsingHistory}}}
  Search Queries: {{{searchQueries}}}

  Template Suggestions:`,
});

const suggestTemplatesFlow = ai.defineFlow(
  {
    name: 'suggestTemplatesFlow',
    inputSchema: SuggestTemplatesInputSchema,
    outputSchema: SuggestTemplatesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
