
"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Siren, Hospital, Shield, MapPin, Loader2 } from "lucide-react";
import { useState, useEffect } from "react";

type EmergencyCallModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onConfirmCall: (service: string) => void;
  userLocation: { lat: number, lng: number };
};

export function EmergencyCallModal({
  isOpen,
  onClose,
  onConfirmCall,
  userLocation,
}: EmergencyCallModalProps) {
  const [callState, setCallState] = useState<'selecting' | 'calling'>('selecting');
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const [countdown, setCountdown] = useState(5);

  useEffect(() => {
    if (!isOpen) {
      // Reset state when modal is closed
      setTimeout(() => {
        setCallState('selecting');
        setSelectedService(null);
        setCountdown(5);
      }, 300); // Delay to allow for closing animation
    }
  }, [isOpen]);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (callState === 'calling' && countdown > 0) {
      timer = setTimeout(() => setCountdown(countdown - 1), 1000);
    } else if (callState === 'calling' && countdown === 0) {
      if(selectedService) {
        onConfirmCall(selectedService);
      }
    }
    return () => clearTimeout(timer);
  }, [callState, countdown, onConfirmCall, selectedService]);

  const handleServiceSelection = (service: string) => {
    setSelectedService(service);
    setCallState('calling');
  };

  const handleCancel = () => {
    setCallState('selecting');
    setCountdown(5);
    setSelectedService(null);
  }

  const renderSelectionScreen = () => (
    <>
      <DialogHeader>
        <div className="flex justify-center mb-4">
          <div className="p-4 bg-white/20 rounded-full">
            <Siren className="h-12 w-12 text-white" />
          </div>
        </div>
        <DialogTitle className="text-center text-3xl font-bold">
          EMERGENCY ASSISTANCE
        </DialogTitle>
        <DialogDescription className="text-center text-red-200">
          Who do you need to contact?
        </DialogDescription>
      </DialogHeader>

      <div className="grid grid-cols-1 gap-4 py-4">
        <Button onClick={() => handleServiceSelection('Police')} size="lg" variant="secondary" className="h-16 text-lg">
          <Shield className="mr-3" />
          Police
        </Button>
        <Button onClick={() => handleServiceSelection('Hospital')} size="lg" variant="secondary" className="h-16 text-lg">
          <Hospital className="mr-3" />
          Hospital
        </Button>
      </div>

      <DialogFooter>
        <Button onClick={onClose} variant="ghost" className="w-full">
          Cancel
        </Button>
      </DialogFooter>
    </>
  );

  const renderCallingScreen = () => (
     <>
      <DialogHeader>
        <div className="flex justify-center mb-4">
            <div className="relative flex h-32 w-32 items-center justify-center">
                <div className="absolute inset-0 bg-white/20 rounded-full animate-ping"></div>
                <Siren className="h-16 w-16 text-white" />
            </div>
        </div>
        <DialogTitle className="text-center text-3xl font-bold">
          CONTACTING {selectedService?.toUpperCase()}
        </DialogTitle>
        <DialogDescription className="text-center text-red-200 flex flex-col items-center">
          <span>Alerting authorities in...</span>
          <span className="text-5xl font-mono font-bold my-4">{countdown}</span>
        </DialogDescription>
      </DialogHeader>

      <div className="py-4 space-y-4">
        <div className="p-4 bg-black/30 rounded-lg text-center">
            <h4 className="font-semibold flex items-center justify-center gap-2">
                <MapPin className="h-5 w-5 text-primary" /> Your Location
            </h4>
            <p className="font-mono text-lg">{userLocation.lat.toFixed(4)}, {userLocation.lng.toFixed(4)}</p>
            <p className="text-xs text-muted-foreground">This will be shared with the authorities.</p>
        </div>
      </div>

      <DialogFooter>
        <Button onClick={handleCancel} variant="secondary" className="w-full">
          Cancel Call
        </Button>
      </DialogFooter>
    </>
  );

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md bg-destructive/90 backdrop-blur-lg border-red-500 text-destructive-foreground transition-all duration-300">
        {callState === 'selecting' ? renderSelectionScreen() : renderCallingScreen()}
      </DialogContent>
    </Dialog>
  );
}
