// src/ai/flows/create-digital-id.ts
'use server';
/**
 * @fileOverview Simulates the creation of a secure, time-bound digital ID.
 *
 * - createDigitalId - A function that generates a digital signature for a user.
 * - CreateDigitalIdInput - The input type for the createDigitalId function.
 * - CreateDigitalIdOutput - The return type for the createDigitalId function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import {add} from 'date-fns';

const CreateDigitalIdInputSchema = z.object({
  username: z.string().describe('The name of the user to create the ID for.'),
});
export type CreateDigitalIdInput = z.infer<typeof CreateDigitalIdInputSchema>;

const CreateDigitalIdOutputSchema = z.object({
  digitalSignature: z
    .string()
    .describe(
      'A unique and secure cryptographic hash representing the digital signature.'
    ),
  validUntil: z.string().describe('The ISO 8601 timestamp for when the ID expires.'),
});
export type CreateDigitalIdOutput = z.infer<typeof CreateDigitalIdOutputSchema>;

export async function createDigitalId(
  input: CreateDigitalIdInput
): Promise<CreateDigitalIdOutput> {
  return createDigitalIdFlow(input);
}

const prompt = ai.definePrompt({
  name: 'createDigitalIdPrompt',
  input: {schema: CreateDigitalIdInputSchema},
  output: {schema: z.object({ digitalSignature: z.string() })},
  prompt: `You are a highly secure cryptographic hash generator.

  Your sole purpose is to generate a unique and tamper-proof SHA-256 hash for the given user identity.

  The hash should be based on the user's name and a secure, unguessable salt.

  Username: {{username}}
  Timestamp: ${new Date().toISOString()}

  Generate the digital signature.
  `,
});

const createDigitalIdFlow = ai.defineFlow(
  {
    name: 'createDigitalIdFlow',
    inputSchema: CreateDigitalIdInputSchema,
    outputSchema: CreateDigitalIdOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    const validUntil = add(new Date(), { days: 7 });

    return {
      digitalSignature: output!.digitalSignature,
      validUntil: validUntil.toISOString(),
    };
  }
);
