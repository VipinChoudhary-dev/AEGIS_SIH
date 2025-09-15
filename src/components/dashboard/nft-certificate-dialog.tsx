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
import { Award, Copy } from "lucide-react";
import Image from "next/image";
import { useMemo } from "react";
import { useToast } from "@/hooks/use-toast";
import { PlaceHolderImages } from "@/lib/placeholder-images";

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
  const fakeTokenId = useMemo(
    () => `0x${[...Array(40)].map(() => Math.floor(Math.random() * 16).toString(16)).join('')}`,
    [isOpen]
  );
  const certificateImage = PlaceHolderImages.find(img => img.id === 'nft-certificate-badge');


  const handleCopy = () => {
    navigator.clipboard.writeText(fakeTokenId);
    toast({
      title: "Copied to clipboard!",
      description: "The token ID has been copied.",
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <div className="flex justify-center mb-4">
            <div className="p-3 bg-accent/10 rounded-full">
              <Award className="h-10 w-10 text-accent" />
            </div>
          </div>
          <DialogTitle className="text-center text-2xl font-bold">
            Collectible Issued!
          </DialogTitle>
          <DialogDescription className="text-center">
            Congratulations, {username}! You've earned a safety collectible.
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
                    className="rounded-full border-4 border-accent shadow-lg"
                />
            )}
            <div className="text-center">
                <p className="text-sm text-muted-foreground">TOKEN ID (MOCK)</p>
                <div className="mt-1 flex items-center gap-2 rounded-md bg-secondary p-2">
                    <code className="font-code text-sm text-secondary-foreground break-all">
                        {fakeTokenId}
                    </code>
                    <Button variant="ghost" size="icon" className="h-7 w-7" onClick={handleCopy}>
                        <Copy className="h-4 w-4" />
                    </Button>
                </div>
            </div>
        </div>

        <DialogFooter>
          <Button onClick={onClose} className="w-full">
            Awesome!
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
