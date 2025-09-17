

'use client';
import { DashboardClient } from "@/components/dashboard/dashboard-client";
import { Skeleton } from "@/components/ui/skeleton";
import { Suspense, useState, useTransition } from "react";
import { NftCertificateDialog } from "@/components/dashboard/nft-certificate-dialog";
import { createDigitalId } from "@/lib/actions";
import type { CreateDigitalIdOutput } from "@/ai/flows/create-digital-id";
import { useSearchParams } from "next/navigation";

function DashboardFallback() {
  return (
    <div className="h-screen w-full flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
            <Skeleton className="h-16 w-16 rounded-full" />
            <Skeleton className="h-8 w-48" />
            <Skeleton className="h-4 w-64" />
        </div>
    </div>
  )
}

function Dashboard() {
  const searchParams = useSearchParams();
  const username = searchParams.get('username') || "Guest";
  
  return (
      <DashboardClient 
        username={username} 
      />
  );
}


export default function DashboardPage() {
  return (
    <Suspense fallback={<DashboardFallback />}>
      <Dashboard />
    </Suspense>
  );
}
