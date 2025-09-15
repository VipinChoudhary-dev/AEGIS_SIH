"use client";

import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Radio } from "lucide-react";

interface SosTabProps {
    onSos: () => void;
    isPending: boolean;
}

export function SosTab({ onSos, isPending }: SosTabProps) {
    return (
        <Card className="bg-black/30 backdrop-blur-lg border-white/20 w-80">
            <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                    <Radio className="text-destructive" />
                    <span>Emergency SOS</span>
                </CardTitle>
            </CardHeader>
            <CardContent>
                <Button
                    variant="destructive"
                    className="w-full"
                    onClick={onSos}
                    disabled={isPending}
                >
                    Send Stealth SOS Alert
                </Button>
            </CardContent>
        </Card>
    )
}
