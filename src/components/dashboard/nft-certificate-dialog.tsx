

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
import { QrCode, ShieldCheck } from "lucide-react";
import Image from "next/image";
import { useToast } from "@/hooks/use-toast";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";

type NftCertificateDialogProps = {
  isOpen: boolean;
  onClose: () => void;
  username: string;
};

export function NftCertificateDialog({
  isOpen,
  onClose,
  username,
}: NftCertificateDialogProps) {
  const { toast } = useToast();
  const qrCodeImage = PlaceHolderImages.find(img => img.id === 'qr-code-placeholder');

  const handleCopy = (textToCopy: string, type: string) => {
    navigator.clipboard.writeText(textToCopy);
    toast({
      title: "Copied to clipboard!",
      description: `The ${type} has been copied.`,
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md bg-black/30 backdrop-blur-lg border-white/20">
        <DialogHeader>
          <div className="flex justify-center mb-4">
            <div className="p-3 bg-primary/10 rounded-full">
              <ShieldCheck className="h-10 w-10 text-primary" />
            </div>
          </div>
          <DialogTitle className="text-center text-2xl font-bold">
            Secure Digital ID
          </DialogTitle>
          <DialogDescription className="text-center">
            This is your secure digital identity for this trip.
          </DialogDescription>
        </DialogHeader>

        <div className="py-4 flex flex-col items-center gap-6">
           <Avatar className="size-24 border-4 border-primary">
            <AvatarImage
              src={`https://api.dicebear.com/8.x/adventurer/svg?seed=${username}`}
              alt={username}
            />
            <AvatarFallback>{username.charAt(0).toUpperCase()}</AvatarFallback>
          </Avatar>
          <h3 className="text-xl font-semibold">{username}</h3>
          
          <div className="w-full space-y-2 text-sm text-center">
              <p className="font-medium text-muted-foreground flex items-center justify-center gap-2"><QrCode className="size-4"/> <span>Verifiable QR Code</span></p>
              {qrCodeImage && (
                <div className="flex justify-center p-4 bg-white rounded-lg">
                    <Image 
                        src={qrCodeImage.imageUrl}
                        alt={qrCodeImage.description}
                        data-ai-hint={qrCodeImage.imageHint}
                        width={200}
                        height={200}
                    />
                </div>
              )}
               <p className="text-xs text-muted-foreground pt-2">
                  Authorities can scan this QR code to verify your identity instantly.
                </p>
          </div>
        </div>

        <DialogFooter>
          <Button onClick={onClose} className="w-full">
            Close
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
