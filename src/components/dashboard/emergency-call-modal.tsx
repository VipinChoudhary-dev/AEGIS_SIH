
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
import { Siren, PhoneOff } from "lucide-react";
import { useState, useEffect, useRef } from "react";

type EmergencyCallModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onConfirmCall: () => void;
};

export function EmergencyCallModal({
  isOpen,
  onClose,
  onConfirmCall,
}: EmergencyCallModalProps) {
  const [countdown, setCountdown] = useState(5);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (isOpen) {
      setCountdown(5);
      audioRef.current?.play().catch(console.error);
    } else {
      audioRef.current?.pause();
      if(audioRef.current) {
        audioRef.current.currentTime = 0;
      }
    }
  }, [isOpen]);
  
  useEffect(() => {
      if (isOpen && countdown > 0) {
          const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
          return () => clearTimeout(timer);
      } else if (isOpen && countdown === 0) {
          onConfirmCall();
      }
  }, [isOpen, countdown, onConfirmCall]);

  const handleCancel = () => {
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md bg-destructive/90 backdrop-blur-lg border-red-500 text-destructive-foreground">
        <DialogHeader>
          <div className="flex justify-center mb-4">
            <div className="p-4 bg-white/20 rounded-full animate-pulse">
              <Siren className="h-12 w-12 text-white" />
            </div>
          </div>
          <DialogTitle className="text-center text-3xl font-bold">
            EMERGENCY CALL
          </DialogTitle>
          <DialogDescription className="text-center text-red-200">
            Contacting authorities in...
          </DialogDescription>
        </DialogHeader>

        <div className="py-4 flex flex-col items-center gap-6">
            <div 
                className="w-40 h-40 rounded-full border-8 border-red-400 flex items-center justify-center text-6xl font-bold text-white"
                style={{'--value': countdown * 20} as React.CSSProperties}
            >
                {countdown}
            </div>
        </div>

        <DialogFooter>
          <Button onClick={handleCancel} variant="secondary" className="w-full text-lg py-6">
            <PhoneOff className="mr-2" />
            Cancel Call
          </Button>
        </DialogFooter>
        <audio ref={audioRef} src="https://assets.mixkit.co/sfx/preview/mixkit-police-siren-us-1643.mp3" loop />
      </DialogContent>
    </Dialog>
  );
}
