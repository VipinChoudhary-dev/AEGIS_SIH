

"use client";

import { useState, useEffect, useCallback, useTransition } from "react";
import { MainMap } from "./main-map";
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
import { Button } from "../ui/button";
import { X } from "lucide-react";
import { MapLegend } from "./map-legend";
import { NftCertificateDialog } from "./nft-certificate-dialog";
import { NftCollectibleCard } from "./nft-collectible-card";

export function DashboardClient({ 
    username,
}: { 
    username: string;
}) {
  const [userPosition, setUserPosition] = useState({ lat: 34.048, lng: -118.245 });
  const [isPsychoSafetyEnabled, setIsPsychoSafetyEnabled] = useState(false);
  const [isDistressDetected, setIsDistressDetected] = useState(false);
  const [guardianAngelWarning, setGuardianAngelWarning] = useState<CustomizeGuardianAngelWarningOutput | null>(null);
  const [isGuardianModalOpen, setIsGuardianModalOpen] = useState(false);
  const [hasShownWarning, setHasShownWarning] = useState(false);
  const [isEmergencyCallModalOpen, setIsEmergencyCallModalOpen] = useState(false);
  const [isSosCardVisible, setIsSosCardVisible] = useState(false);
  const [isPsychoSafetyCardVisible, setIsPsychoSafetyCardVisible] = useState(false);
  const [isCollectibleCardVisible, setIsCollectibleCardVisible] = useState(false);
  const [isIdModalOpen, setIsIdModalOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  const { toast } = useToast();

  const handleUserPositionChange = useCallback((position: google.maps.LatLngLiteral) => {
    setUserPosition(position);
  }, []);

  useEffect(() => {
    if (isPointInPolygon(userPosition, DANGER_ZONE_POLYGON)) {
      if (!hasShownWarning) {
        const nearestIncident = MOCK_INCIDENTS[1];
        // Show initial warning immediately
        setGuardianAngelWarning({
          warningMessage: `High-risk zone entered: ${nearestIncident.type} reported nearby.`,
          suggestedActions: [
            "Be aware of your surroundings.",
            "Avoid walking alone if possible.",
            "Have your phone ready."
          ]
        });
        setIsGuardianModalOpen(true);
        setHasShownWarning(true); // Mark that the warning has been shown

        // Then, fetch the customized AI warning
        startTransition(async () => {
          const warning = await getGuardianAngelWarning(nearestIncident, "a dense urban area");
          setGuardianAngelWarning(warning);
        });
      }
    } else {
      if (hasShownWarning) {
        setGuardianAngelWarning(null);
        setIsGuardianModalOpen(false);
        setHasShownWarning(false); // Reset when user leaves the zone
      }
    }
  }, [userPosition, hasShownWarning]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPsychoSafetyEnabled) {
      interval = setInterval(() => {
        if (Math.random() < 0.2) { // 20% chance per 5 seconds
          setIsDistressDetected(true);
          // When distress is auto-detected, show the card
          setIsPsychoSafetyCardVisible(true);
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
      setIsSosCardVisible(false);
    });
  };

  const handleEmergencyCall = () => {
    setIsEmergencyCallModalOpen(true);
  };
  
  const handleConfirmEmergencyCall = (service: string) => {
    console.log(`Simulating emergency call to ${service}...`);
    toast({
        title: `Emergency Call Placed (Simulation)`,
        description: `Contacting ${service} with your location: ${userPosition.lat.toFixed(4)}, ${userPosition.lng.toFixed(4)}.`,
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
  
  const handleCloseGuardianModal = () => {
    setIsGuardianModalOpen(false);
  };

  const handleViewDigitalId = () => {
    setIsIdModalOpen(true);
  }


  return (
    <>
      <DashboardSidebar 
        onPsychoSafetyToggle={() => setIsPsychoSafetyCardVisible(prev => !prev)} 
        onSosToggle={() => setIsSosCardVisible(prev => !prev)}
        onEmergencyCall={handleEmergencyCall}
        onViewDigitalId={handleViewDigitalId}
        onToggleNftCollectible={() => setIsCollectibleCardVisible(prev => !prev)}
      />
      <SidebarInset>
        <div className="h-dvh flex flex-col p-4 gap-4">
            <div className="flex-1 relative rounded-lg overflow-hidden shadow-2xl border border-white/10">
              <MainMap userPosition={userPosition} onUserPositionChange={handleUserPositionChange} />
              <MapLegend />
              <div className="absolute top-4 left-4 grid gap-4">
                  {isCollectibleCardVisible && (
                    <div className="relative">
                      <NftCollectibleCard />
                       <Button 
                          variant="ghost" 
                          size="icon" 
                          className="absolute -top-2 -right-2 h-6 w-6 bg-black/50 hover:bg-black/80 rounded-full"
                          onClick={() => setIsCollectibleCardVisible(false)}
                      >
                          <X className="h-4 w-4" />
                      </Button>
                    </div>
                  )}
                  {isSosCardVisible && (
                     <div className="relative">
                        <SosTab onSos={handleStealthSOS} isPending={isPending}/>
                        <Button 
                            variant="ghost" 
                            size="icon" 
                            className="absolute -top-2 -right-2 h-6 w-6 bg-black/50 hover:bg-black/80 rounded-full"
                            onClick={() => setIsSosCardVisible(false)}
                        >
                            <X className="h-4 w-4" />
                        </Button>
                     </div>
                  )}
                  {isPsychoSafetyCardVisible && (
                    <div className="relative">
                        <PsychoSafetyCard
                            isEnabled={isPsychoSafetyEnabled}
                            isDistressDetected={isDistressDetected}
                            onToggle={handlePsychoSafetyToggle}
                            onMarkSafe={() => setIsDistressDetected(false)}
                        />
                        <Button 
                            variant="ghost" 
                            size="icon" 
                            className="absolute -top-2 -right-2 h-6 w-6 bg-black/50 hover:bg-black/80 rounded-full"
                            onClick={() => setIsPsychoSafetyCardVisible(false)}
                        >
                            <X className="h-4 w-4" />
                        </Button>
                    </div>
                  )}
              </div>
            </div>
        </div>
      </SidebarInset>
      <GuardianAngelModal
        isOpen={isGuardianModalOpen}
        onClose={handleCloseGuardianModal}
        warningData={guardianAngelWarning}
        isPending={isPending}
      />
      <EmergencyCallModal
        isOpen={isEmergencyCallModalOpen}
        onClose={() => setIsEmergencyCallModalOpen(false)}
        onConfirmCall={handleConfirmEmergencyCall}
        userLocation={userPosition}
       />
      <NftCertificateDialog
        isOpen={isIdModalOpen}
        onClose={() => setIsIdModalOpen(false)}
        username={username}
      />
    </>
  );
}
