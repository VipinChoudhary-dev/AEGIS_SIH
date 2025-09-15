
"use client";

import { useState, useEffect, useCallback, useTransition } from "react";
import { MainMap } from "./main-map";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { HeartPulse, ShieldCheck, Siren } from "lucide-react";
import { GuardianAngelModal } from "./guardian-angel-modal";
import { getGuardianAngelWarning, logStealthSOS } from "@/lib/actions";
import { isPointInPolygon } from "@/lib/map-utils";
import { DANGER_ZONE_POLYGON, MOCK_INCIDENTS } from "@/lib/mock-data";
import type { CustomizeGuardianAngelWarningOutput } from "@/ai/flows/customize-guardian-angel-warning";
import { useToast } from "@/hooks/use-toast";
import { SosTab } from "./sos-tab";
import { PsychoSafetyCard } from "./psycho-safety-card";
import { DashboardSidebar } from "./dashboard-sidebar";
import { SidebarInset } from "../ui/sidebar";
import { EmergencyCallModal } from "./emergency-call-modal";

export function DashboardClient({ 
    username,
    onIssueNft,
}: { 
    username: string;
    onIssueNft: () => void;
}) {
  const [userPosition, setUserPosition] = useState({ lat: 34.048, lng: -118.245 });
  const [isPsychoSafetyEnabled, setIsPsychoSafetyEnabled] = useState(false);
  const [isDistressDetected, setIsDistressDetected] = useState(false);
  const [guardianAngelWarning, setGuardianAngelWarning] = useState<CustomizeGuardianAngelWarningOutput | null>(null);
  const [isGuardianModalOpen, setIsGuardianModalOpen] = useState(false);
  const [isEmergencyCallModalOpen, setIsEmergencyCallModalOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  const { toast } = useToast();

  const handleUserPositionChange = useCallback((position: google.maps.LatLngLiteral) => {
    setUserPosition(position);
  }, []);

  useEffect(() => {
    if (isPointInPolygon(userPosition, DANGER_ZONE_POLYGON)) {
      if (!isGuardianModalOpen && !guardianAngelWarning) {
        startTransition(async () => {
          const nearestIncident = MOCK_INCIDENTS[1];
          const warning = await getGuardianAngelWarning(nearestIncident, "a dense urban area");
          setGuardianAngelWarning(warning);
          setIsGuardianModalOpen(true);
        });
      }
    } else {
      setGuardianAngelWarning(null);
      if (isGuardianModalOpen) {
        setIsGuardianModalOpen(false);
      }
    }
  }, [userPosition, isGuardianModalOpen, guardianAngelWarning]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPsychoSafetyEnabled) {
      interval = setInterval(() => {
        if (Math.random() < 0.2) { // 20% chance per 5 seconds
          setIsDistressDetected(true);
        }
      }, 5000);
    } else {
      setIsDistressDetected(false);
    }
    return () => clearInterval(interval);
  }, [isPsychoSafetyEnabled]);

  const handleStealthSOS = () => {
    startTransition(async () => {
      await logStealthSOS(username, userPosition);
      toast({
        title: "Stealth SOS Activated (Simulation)",
        description: "An alert has been logged to the console.",
        variant: "destructive",
      });
      // Reset distress after SOS is sent
      if(isDistressDetected) {
        setIsDistressDetected(false);
      }
    });
  };

  const handleEmergencyCall = () => {
    setIsEmergencyCallModalOpen(true);
  };
  
  const handleConfirmEmergencyCall = () => {
    console.log("Simulating emergency call to police...");
    toast({
        title: "Emergency Call Placed (Simulation)",
        description: "Authorities have been notified of your location.",
        variant: "destructive",
    });
    setIsEmergencyCallModalOpen(false);
  }

  const handlePsychoSafetyToggle = (enabled: boolean) => {
    setIsPsychoSafetyEnabled(enabled)
    if(enabled) {
        toast({
            title: "Psycho-Safety Enabled (Simulation)",
            description: "Simulated distress detection is now active.",
        });
    } else {
        toast({
            title: "Psycho-Safety Disabled",
            description: "Simulated distress detection is now inactive.",
        });
    }
  };

  return (
    <>
      <DashboardSidebar 
        onIssueNft={onIssueNft} 
        onPsychoSafetyToggle={handlePsychoSafetyToggle} 
        onSos={handleStealthSOS}
        onEmergencyCall={handleEmergencyCall}
      />
      <SidebarInset>
        <div className="h-dvh flex flex-col p-4 gap-4">
            <div className="flex-1 relative rounded-lg overflow-hidden shadow-2xl border border-white/10">
            <MainMap userPosition={userPosition} onUserPositionChange={handleUserPositionChange} />
            <div className="absolute top-4 left-4 grid gap-4">
                <SosTab onSos={handleStealthSOS} isPending={isPending}/>
                <PsychoSafetyCard
                    isEnabled={isPsychoSafetyEnabled}
                    isDistressDetected={isDistressDetected}
                    onToggle={handlePsychoSafetyToggle}
                    onMarkSafe={() => setIsDistressDetected(false)}
                />
            </div>
            </div>
        </div>
      </SidebarInset>
      <GuardianAngelModal
        isOpen={isGuardianModalOpen}
        onClose={() => setIsGuardianModalOpen(false)}
        warningData={guardianAngelWarning}
        isPending={isPending}
      />
      <EmergencyCallModal
        isOpen={isEmergencyCallModalOpen}
        onClose={() => setIsEmergencyCallModalOpen(false)}
        onConfirmCall={handleConfirmEmergencyCall}
       />
    </>
  );
}
