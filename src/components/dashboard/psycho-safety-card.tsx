"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Switch } from "../ui/switch";
import { Label } from "../ui/label";
import { Button } from "../ui/button";
import { HeartPulse, ShieldCheck, Siren } from "lucide-react";

interface PsychoSafetyCardProps {
    isEnabled: boolean;
    isDistressDetected: boolean;
    onToggle: (enabled: boolean) => void;
    onMarkSafe: () => void;
}

export function PsychoSafetyCard({ isEnabled, isDistressDetected, onToggle, onMarkSafe }: PsychoSafetyCardProps) {
    return (
        <Card className="bg-black/30 backdrop-blur-lg border-white/20 w-80">
            <CardHeader>
                <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2 text-lg">
                        <HeartPulse className="text-primary" />
                        <span>Psycho-Safety</span>
                    </CardTitle>
                    <Switch
                        id="psycho-safety-toggle"
                        checked={isEnabled}
                        onCheckedChange={onToggle}
                    />
                </div>
                <CardDescription>
                    {isEnabled ? "Monitoring for distress signals." : "Currently inactive."}
                </CardDescription>
            </CardHeader>
            {isEnabled && (
                 <CardContent>
                 {isDistressDetected ? (
                   <div className="flex flex-col gap-4">
                     <div className="flex items-center gap-2 p-3 rounded-md bg-destructive/20 text-destructive-foreground">
                       <Siren className="h-6 w-6 text-destructive" />
                       <div className="flex flex-col">
                         <span className="font-bold">Distress Detected!</span>
                         <span className="text-xs">Your Guardian is on alert.</span>
                       </div>
                     </div>
                     <Button variant="secondary" onClick={onMarkSafe} size="sm">
                       I'm Safe
                     </Button>
                   </div>
                 ) : (
                   <div className="flex items-center gap-2 p-3 rounded-md bg-green-500/20 text-green-400">
                     <ShieldCheck className="h-6 w-6 text-green-500" />
                     <div className="flex flex-col">
                       <span className="font-bold">You are Protected</span>
                       <span className="text-xs">No distress signals detected.</span>
                     </div>
                   </div>
                 )}
               </CardContent>
            )}
        </Card>
    )
}
