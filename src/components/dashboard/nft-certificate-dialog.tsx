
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
import { Copy, ShieldCheck, CalendarClock, Fingerprint } from "lucide-react";
import Image from "next/image";
import { useToast } from "@/hooks/use-toast";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import type { CreateDigitalIdOutput } from "@/ai/flows/create-digital-id";
import { Skeleton } from "../ui/skeleton";
import { format } from "date-fns";

type NftCertificateDialogProps = {
  isOpen: boolean;
  onClose: () => void;
  username: string;
  nftData: CreateDigitalIdOutput | null;
  isPending: boolean;
};

export function NftCertificateDialog({
  isOpen,
  onClose,
  username,
  nftData,
  isPending,
}: NftCertificateDialogProps) {
  const { toast } = useToast();
  const certificateImage = PlaceHolderImages.find(img => img.id === 'nft-certificate-badge');

  const handleCopy = (textToCopy: string, type: string) => {
    navigator.clipboard.writeText(textToCopy);
    toast({
      title: "Copied to clipboard!",
      description: `The ${type} has been copied.`,
    });
  };

  const isStillPending = isPending || !nftData;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-lg bg-black/30 backdrop-blur-lg border-white/20">
        <DialogHeader>
          <div className="flex justify-center mb-4">
            <div className="p-3 bg-primary/10 rounded-full">
              <ShieldCheck className="h-10 w-10 text-primary" />
            </div>
          </div>
          <DialogTitle className="text-center text-2xl font-bold">
            {isStillPending ? "Issuing Digital ID..." : "Secure Digital ID Issued!"}
          </DialogTitle>
          <DialogDescription className="text-center">
            {isStillPending 
              ? "Please wait while we generate your secure credential." 
              : `Congratulations, ${username}! Your secure digital identity is ready.`
            }
          </DialogDescription>
        </DialogHeader>

        <div className="py-4 flex flex-col items-center gap-6">
          {certificateImage && (
            <Image
              src={certificateImage.imageUrl}
              alt={certificateImage.description}
              data-ai-hint={certificateImage.imageHint}
              width={150}
              height={150}
              className="rounded-full border-4 border-primary shadow-lg"
            />
          )}
          {isStillPending ? (
            <div className="w-full space-y-4 pt-4">
                <Skeleton className="h-12 w-full bg-white/10" />
                <Skeleton className="h-12 w-full bg-white/10" />
            </div>
          ) : (
            <div className="w-full space-y-4 text-sm">
                <div className="space-y-1">
                    <p className="font-medium text-muted-foreground flex items-center gap-2"><Fingerprint className="size-4"/> <span>Digital Signature (Mock)</span></p>
                    <div className="flex items-center gap-2 rounded-md bg-secondary p-2">
                        <code className="font-code text-secondary-foreground break-all text-xs">
                            {nftData.digitalSignature}
                        </code>
                        <Button variant="ghost" size="icon" className="h-7 w-7 flex-shrink-0" onClick={() => handleCopy(nftData.digitalSignature, "Digital Signature")}>
                            <Copy className="h-4 w-4" />
                        </Button>
                    </div>
                </div>
                 <div className="space-y-1">
                    <p className="font-medium text-muted-foreground flex items-center gap-2"><CalendarClock className="size-4"/> <span>Valid Until</span></p>
                    <div className="flex items-center gap-2 rounded-md bg-secondary p-2">
                        <code className="font-code text-secondary-foreground break-all">
                           {format(new Date(nftData.validUntil), "PPPp")}
                        </code>
                    </div>
                </div>
            </div>
          )}
        </div>

        <DialogFooter>
          <Button onClick={onClose} className="w-full" disabled={isStillPending}>
            {isStillPending ? "Please wait..." : "Awesome!"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
