
'use client';
import { AegisLogo } from "@/components/icons";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Suspense } from "react";
import { CreateIdClient } from "@/components/create-id/create-id-client";

function CreateIdPage() {
    return (
        <div className="flex min-h-svh w-full items-center justify-center animated-gradient px-4">
            <Card className="w-full max-w-md bg-black/30 backdrop-blur-lg border-white/20">
                <CardHeader className="text-center">
                    <div className="mx-auto mb-4">
                        <AegisLogo className="h-16 w-16 text-primary" />
                    </div>
                    <CardTitle className="text-3xl font-bold tracking-tight">Create Your Digital ID</CardTitle>
                    <CardDescription>
                        For your safety, please provide some basic information to generate a secure, temporary digital identity for your trip.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                   <CreateIdClient />
                </CardContent>
            </Card>
        </div>
    );
}


export default function CreateId() {
    return (
        <Suspense>
            <CreateIdPage />
        </Suspense>
    )
}
