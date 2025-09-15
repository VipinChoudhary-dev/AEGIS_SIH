import { SidebarProvider } from "@/components/ui/sidebar";
import { type ReactNode, Suspense } from "react";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <Suspense>
      <SidebarProvider>
        {children}
      </SidebarProvider>
    </Suspense>
  );
}
