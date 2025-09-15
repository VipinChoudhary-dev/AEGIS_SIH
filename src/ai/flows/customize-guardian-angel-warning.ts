// src/ai/flows/customize-guardian-angel-warning.ts
'use server';
/**
 * @fileOverview Customizes the AI Guardian Angel's warning messages based on the type of incident reported.
 *
 * - customizeGuardianAngelWarning - A function that generates a tailored warning message.
 * - CustomizeGuardianAngelWarningInput - The input type for the customizeGuardianAngelWarning function.
 * - CustomizeGuardianAngelWarningOutput - The return type for the customizeGuardianAngelWarning function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CustomizeGuardianAngelWarningInputSchema = z.object({
  incidentType: z
    .string()
    .describe('The type of incident reported in the heatmap zone.'),
  userLocationDescription: z
    .string()
    .describe('A description of the user\'s current location.'),
});
export type CustomizeGuardianAngelWarningInput = z.infer<
  typeof CustomizeGuardianAngelWarningInputSchema
>;

const CustomizeGuardianAngelWarningOutputSchema = z.object({
  warningMessage: z
    .string()
    .describe('A customized warning message based on the incident type.'),
  suggestedActions: z
    .array(z.string())
    .describe('A list of suggested actions for the user to take.'),
});
export type CustomizeGuardianAngelWarningOutput = z.infer<
  typeof CustomizeGuardianAngelWarningOutputSchema
>;

export async function customizeGuardianAngelWarning(
  input: CustomizeGuardianAngelWarningInput
): Promise<CustomizeGuardianAngelWarningOutput> {
  return customizeGuardianAngelWarningFlow(input);
}

const prompt = ai.definePrompt({
  name: 'customizeGuardianAngelWarningPrompt',
  input: {schema: CustomizeGuardianAngelWarningInputSchema},
  output: {schema: CustomizeGuardianAngelWarningOutputSchema},
  prompt: `You are the AI Guardian Angel, providing safety warnings and advice to the user.

  The user is currently located in the following area:
  {{userLocationDescription}}

  There has been a report of the following incident in this zone:
  {{incidentType}}

  Generate a concise and informative warning message that is tailored to the specific incident type and the user's location.

  Also, provide a list of 2-3 suggested actions the user can take to ensure their safety.

  Format your response as a JSON object with 'warningMessage' and 'suggestedActions' fields.
  `,
});

const customizeGuardianAngelWarningFlow = ai.defineFlow(
  {
    name: 'customizeGuardianAngelWarningFlow',
    inputSchema: CustomizeGuardianAngelWarningInputSchema,
    outputSchema: CustomizeGuardianAngelWarningOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
