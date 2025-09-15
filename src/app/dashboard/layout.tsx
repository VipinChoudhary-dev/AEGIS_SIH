import { SidebarProvider } from "@/components/ui/sidebar";
import { type ReactNode, Suspense } from "react";
import { I18nProvider } from "@/components/i18n/i18n-provider";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <Suspense>
      <I18nProvider>
        <SidebarProvider>
          {children}
        </SidebarProvider>
      </I18nProvider>
    </Suspense>
  );
}
