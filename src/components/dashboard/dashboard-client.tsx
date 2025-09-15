"use client";

import { useState, useEffect, useCallback, useTransition } from "react";
import { MainMap } from "./main-map";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Switch } from "../ui/switch";
import { Label } from "../ui/label";
import { HeartPulse, RadioTower, ShieldCheck, Siren } from "lucide-react";
import { Button } from "../ui/button";
import { GuardianAngelModal } from "./guardian-angel-modal";
import { getGuardianAngelWarning, logStealthSOS } from "@/lib/actions";
import { isPointInPolygon } from "@/lib/map-utils";
import { DANGER_ZONE_POLYGON, MOCK_INCIDENTS } from "@/lib/mock-data";
import type { CustomizeGuardianAngelWarningOutput } from "@/ai/flows/customize-guardian-angel-warning";
import { useToast } from "@/hooks/use-toast";
import { NftCertificateDialog } from "./nft-certificate-dialog";
import { DashboardSidebar } from "./dashboard-sidebar";

export function DashboardClient({ username }: { username: string }) {
  const [userPosition, setUserPosition] = useState({ lat: 34.048, lng: -118.245 });
  const [isPsychoSafetyEnabled, setIsPsychoSafetyEnabled] = useState(false);
  const [isDistressDetected, setIsDistressDetected] = useState(false);
  const [guardianAngelWarning, setGuardianAngelWarning] = useState<CustomizeGuardianAngelWarningOutput | null>(null);
  const [isGuardianModalOpen, setIsGuardianModalOpen] = useState(false);
  const [isNftDialogOpen, setIsNftDialogOpen] = useState(false);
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
      const result = await logStealthSOS(username, userPosition);
      toast({
        title: "Stealth SOS Activated (Simulation)",
        description: "An alert has been logged to the console.",
        variant: "destructive",
      });
      setIsDistressDetected(false);
    });
  };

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
        onPsychoSafetyToggle={() => handlePsychoSafetyToggle(!isPsychoSafetyEnabled)}
        onIssueNft={() => setIsNftDialogOpen(true)}
      />
      <div className="h-dvh flex flex-col p-4 gap-4">
        <div className="flex-1 relative rounded-lg overflow-hidden shadow-2xl border border-white/10">
          <MainMap userPosition={userPosition} onUserPositionChange={handleUserPositionChange} />
          {isPsychoSafetyEnabled && (
            <div className="absolute top-4 left-4">
              <Card className="bg-black/30 backdrop-blur-lg border-white/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <HeartPulse className="text-primary" />
                    <span>Psycho-Safety Active</span>
                  </CardTitle>
                  <CardDescription>This is a simulation.</CardDescription>
                </CardHeader>
                {isDistressDetected && (
                   <CardContent className="flex flex-col gap-4">
                    <div className="flex items-center gap-2 p-3 rounded-md bg-destructive/20 text-destructive-foreground">
                        <Siren className="h-6 w-6 text-destructive"/>
                        <div className="flex flex-col">
                            <span className="font-bold">Distress Detected!</span>
                            <span className="text-xs">Your Guardian is on alert.</span>
                        </div>
                    </div>
                     <Button variant="destructive" onClick={handleStealthSOS} disabled={isPending}>
                       <RadioTower className="mr-2" /> Send Stealth SOS
                     </Button>
                     <Button variant="secondary" onClick={() => setIsDistressDetected(false)}>
                       I'm Safe
                     </Button>
                   </CardContent>
                )}
                 {!isDistressDetected && (
                     <CardContent className="flex flex-col gap-4">
                        <div className="flex items-center gap-2 p-3 rounded-md bg-green-500/20 text-green-400">
                            <ShieldCheck className="h-6 w-6 text-green-500"/>
                            <div className="flex flex-col">
                                <span className="font-bold">You are Protected</span>
                                <span className="text-xs">Monitoring for signs of distress.</span>
                            </div>
                        </div>
                        <Button variant="outline" onClick={handleStealthSOS} disabled={isPending}>
                            Shake to SOS (Simulate)
                        </Button>
                     </CardContent>
                 )}
              </Card>
            </div>
          )}
        </div>
      </div>
      <GuardianAngelModal
        isOpen={isGuardianModalOpen}
        onClose={() => setIsGuardianModalOpen(false)}
        warningData={guardianAngelWarning}
        isPending={isPending}
      />
      <NftCertificateDialog
        isOpen={isNftDialogOpen}
        onClose={() => setIsNftDialogOpen(false)}
        username={username}
      />
    </>
  );
}
