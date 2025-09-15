
"use server";

import { customizeGuardianAngelWarning, CustomizeGuardianAngelWarningOutput } from "@/ai/flows/customize-guardian-angel-warning";
import { createDigitalId, CreateDigitalIdOutput } from "@/ai/flows/create-digital-id";
import type { Incident } from "./mock-data";

export async function getGuardianAngelWarning(
  incident: Incident,
  userLocationDescription: string
): Promise<CustomizeGuardianAngelWarningOutput> {
  try {
    const result = await customizeGuardianAngelWarning({
      incidentType: incident.type,
      userLocationDescription,
    });
    return result;
  } catch (error) {
    console.error("Error getting guardian angel warning:", error);
    // Return a fallback warning in case of an error
    return {
      warningMessage: `High-risk zone entered: ${incident.type} reported nearby.`,
      suggestedActions: [
        "Be aware of your surroundings.",
        "Avoid walking alone.",
        "Proceed with caution.",
      ],
    };
  }
}

export async function logStealthSOS(
  username: string,
  location: { lat: number; lng: number }
): Promise<{ success: boolean; message: string }> {
  const timestamp = new Date().toISOString();
  console.log("===============================");
  console.log("STEALTH SOS ALERT TRIGGERED!");
  console.log(`  User: ${username}`);
  console.log(`  Location: Lat: ${location.lat}, Lng: ${location.lng}`);
  console.log(`  Timestamp: ${timestamp}`);
  console.log("===============================");

  // In a real app, this would send an email, SMS, or database entry.
  return {
    success: true,
    message: "Stealth SOS has been sent.",
  };
}


export async function createDigitalIdAndIssueNft(username: string): Promise<CreateDigitalIdOutput> {
    try {
        const result = await createDigitalId({ username });
        return result;
    } catch (error) {
        console.error("Error creating digital ID:", error);
        // Fallback in case of error
        return {
            digitalSignature: "Error: Could not generate a secure signature.",
            validUntil: new Date().toISOString(),
        }
    }
}
