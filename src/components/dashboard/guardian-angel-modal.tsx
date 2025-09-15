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
import { AlertTriangle, Shield, Check } from "lucide-react";
import type { CustomizeGuardianAngelWarningOutput } from "@/ai/flows/customize-guardian-angel-warning";
import { Skeleton } from "../ui/skeleton";

type GuardianAngelModalProps = {
  isOpen: boolean;
  onClose: () => void;
  warningData: CustomizeGuardianAngelWarningOutput | null;
  isPending: boolean;
};

export function GuardianAngelModal({
  isOpen,
  onClose,
  warningData,
  isPending,
}: GuardianAngelModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md bg-black/30 backdrop-blur-lg border-white/20">
        <DialogHeader>
          <div className="flex justify-center mb-4">
            <div className="p-3 bg-destructive/20 rounded-full">
              <AlertTriangle className="h-10 w-10 text-destructive" />
            </div>
          </div>
          <DialogTitle className="text-center text-2xl font-bold">
            AI Guardian Angel Warning
          </DialogTitle>
          <DialogDescription className="text-center">
            You have entered a high-risk zone. Please be cautious.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4 space-y-4">
          {isPending || !warningData ? (
             <div className="space-y-4">
                <Skeleton className="h-8 w-full bg-white/10" />
                <Skeleton className="h-4 w-3/4 bg-white/10" />
                <Skeleton className="h-4 w-full bg-white/10" />
                <Skeleton className="h-4 w-1/2 bg-white/10" />
             </div>
          ) : (
            <>
              <div className="p-4 bg-secondary/50 rounded-lg">
                <p className="font-semibold text-foreground text-center">
                  {warningData.warningMessage}
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2 flex items-center gap-2">
                  <Shield className="h-5 w-5 text-primary" /> Suggested Actions:
                </h4>
                <ul className="space-y-2 list-inside">
                  {warningData.suggestedActions.map((action, index) => (
                    <li key={index} className="flex items-start gap-2">
                       <Check className="h-5 w-5 text-accent mt-0.5 flex-shrink-0" />
                      <span>{action}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </>
          )}
        </div>
        <DialogFooter>
          <Button onClick={onClose} className="w-full">
            I Understand
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
