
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
import { Siren, Hospital, Building, Shield } from "lucide-react";

type EmergencyCallModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onConfirmCall: (service: string) => void;
};

export function EmergencyCallModal({
  isOpen,
  onClose,
  onConfirmCall,
}: EmergencyCallModalProps) {

  const handleServiceSelection = (service: string) => {
    onConfirmCall(service);
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md bg-destructive/90 backdrop-blur-lg border-red-500 text-destructive-foreground">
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
            <Button onClick={() => handleServiceSelection('Local Authorities')} size="lg" variant="secondary" className="h-16 text-lg">
                <Building className="mr-3" />
                Local Authorities
            </Button>
        </div>

        <DialogFooter>
          <Button onClick={onClose} variant="ghost" className="w-full">
            Cancel
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
