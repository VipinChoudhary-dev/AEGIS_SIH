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
  idType: z.string().describe('The type of identification document (e.g., Passport, Aadhaar).'),
  idNumber: z.string().describe('The identification number from the document.'),
  emergencyContact: z.string().describe('The name or number of an emergency contact.'),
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
  output: {schema: CreateDigitalIdOutputSchema},
  prompt: `You are a secure digital identity generator for a tourist safety application.

  Your purpose is to generate a unique, secure, and tamper-proof digital signature for a tourist's temporary ID. This signature acts as a blockchain-style entry.

  The signature should be a SHA-256 like hash based on the tourist's name, their ID document, and a secure, unguessable salt based on the current timestamp.

  The ID should be valid for 7 days from the moment of creation.

  Tourist Name: {{username}}
  ID Type: {{idType}}
  ID Number: {{idNumber}}
  Emergency Contact: {{emergencyContact}}
  Current Timestamp: ${new Date().toISOString()}

  Generate the unique digital signature and calculate the validUntil date.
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

    if (!output?.digitalSignature || !output?.validUntil) {
      throw new Error("AI failed to generate a complete digital signature.");
    }

    return output;
  }
);
