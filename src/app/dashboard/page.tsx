import { DashboardClient } from "@/components/dashboard/dashboard-client";
import { Skeleton } from "@/components/ui/skeleton";
import { Suspense } from "react";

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

export default function DashboardPage({
  searchParams,
}: {
  searchParams: { username?: string };
}) {
  const username = searchParams.username || "Guest";

  return (
    <Suspense fallback={<DashboardFallback />}>
      <DashboardClient username={username} />
    </Suspense>
  );
}
