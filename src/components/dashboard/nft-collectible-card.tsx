
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Award } from "lucide-react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function NftCollectibleCard() {
    const rhinoImage = PlaceHolderImages.find(img => img.id === 'baby-rhino-nft');

    return (
        <Card className="bg-black/30 backdrop-blur-lg border-white/20 w-80">
            <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                    <Award className="text-primary" />
                    <span>NFT Collectible</span>
                </CardTitle>
                <CardDescription>
                    You've earned a collectible for visiting a verified safe location!
                </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center gap-4">
                 {rhinoImage && (
                    <Image 
                        src={rhinoImage.imageUrl}
                        alt={rhinoImage.description}
                        data-ai-hint={rhinoImage.imageHint}
                        width={200}
                        height={200}
                        className="rounded-lg shadow-lg"
                    />
                 )}
                 <div className="text-center">
                    <h4 className="font-semibold">Baby Rhino of Kaziranga</h4>
                    <p className="text-xs text-muted-foreground">Issued by Aegis Safe Travels</p>
                 </div>
            </CardContent>
        </Card>
    )
}
