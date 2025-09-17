

"use client";

import { useSearchParams } from "next/navigation";
import { AegisLogo } from "../icons";
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarSeparator,
} from "../ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { HeartPulse, LogOut, PanelLeft, MessageSquareWarning, Phone, Globe, Fingerprint, Award } from "lucide-react";
import { Button } from "../ui/button";
import { useSidebar } from "../ui/sidebar";
import Link from "next/link";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useTranslation } from "../i18n/i18n-provider";
import { LANGUAGES } from "@/lib/locales/languages";

// This is a placeholder for the actual props that would be passed from the main client component
interface DashboardSidebarProps {
  onPsychoSafetyToggle?: () => void;
  onSosToggle?: () => void;
  onEmergencyCall?: () => void;
  onViewDigitalId?: () => void;
  onToggleNftCollectible?: () => void;
}


export function DashboardSidebar({ onPsychoSafetyToggle, onSosToggle, onEmergencyCall, onViewDigitalId, onToggleNftCollectible }: DashboardSidebarProps) {
  const { toggleSidebar, state } = useSidebar();
  const searchParams = useSearchParams();
  const username = searchParams.get("username") || "Guest";
  const { t, setLanguage, language } = useTranslation();

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <AegisLogo className="size-8 text-primary" />
            <span className="text-lg font-semibold group-data-[collapsible=icon]:hidden">
              Aegis
            </span>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="size-7 group-data-[collapsible=icon]:hidden"
            onClick={toggleSidebar}
          >
            <PanelLeft />
          </Button>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarGroup>
              <SidebarGroupLabel>{t('safetyTools')}</SidebarGroupLabel>
              <SidebarMenu>
                <SidebarMenuItem>
                   <SidebarMenuButton onClick={onViewDigitalId} tooltip={t('viewDigitalId')}>
                     <Fingerprint />
                     <span>{t('digitalId')}</span>
                   </SidebarMenuButton>
                 </SidebarMenuItem>
                 <SidebarMenuItem>
                   <SidebarMenuButton 
                     onClick={onPsychoSafetyToggle} 
                     tooltip={t('enablePsychoSafety')}
                   >
                     <HeartPulse />
                     <span>{t('psychoSafety')}</span>
                   </SidebarMenuButton>
                 </SidebarMenuItem>
                  <SidebarMenuItem>
                   <SidebarMenuButton onClick={onSosToggle} tooltip={t('sendSosAlert')}>
                     <MessageSquareWarning />
                     <span>{t('sendSOS')}</span>
                   </SidebarMenuButton>
                 </SidebarMenuItem>
                 <SidebarMenuItem>
                   <SidebarMenuButton onClick={onEmergencyCall} tooltip={t('emergencyCall')}>
                     <Phone />
                     <span>{t('emergencyCall')}</span>
                   </SidebarMenuButton>
                 </SidebarMenuItem>
                 <SidebarMenuItem>
                    <SidebarMenuButton onClick={onToggleNftCollectible} tooltip={t('viewCollectibles')}>
                      <Award />
                      <span>{t('collectibles')}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroup>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarGroup>
                <SidebarGroupLabel>{t('settings')}</SidebarGroupLabel>
                 <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                         <SidebarMenuButton tooltip={t('selectLanguage')}>
                            <Globe />
                            <span>{t('language')}</span>
                        </SidebarMenuButton>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="w-56 ml-2">
                        <DropdownMenuLabel>{t('selectLanguage')}</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        {LANGUAGES.map((lang) => (
                           <DropdownMenuItem key={lang.code} onSelect={() => setLanguage(lang.code)}>
                            {lang.name}
                           </DropdownMenuItem>
                        ))}
                    </DropdownMenuContent>
                </DropdownMenu>
            </SidebarGroup>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarContent>

      <SidebarSeparator />

      <SidebarHeader>
        <div className="flex items-center gap-3">
          <Avatar className="size-9">
            <AvatarImage
              src={`https://api.dicebear.com/8.x/bottts-neutral/svg?seed=${username}`}
              alt={username}
            />
            <AvatarFallback>{username.charAt(0).toUpperCase()}</AvatarFallback>
          </Avatar>
          <div className="flex flex-col overflow-hidden group-data-[collapsible=icon]:hidden">
            <span className="font-medium truncate">{username}</span>
            <span className="text-xs text-muted-foreground">{t('userStatus')}</span>
          </div>
          <Button
              asChild
              variant="ghost"
              size="icon"
              className="ml-auto size-7 group-data-[collapsible=icon]:hidden"
            >
              <Link href="/">
                <LogOut />
              </Link>
            </Button>
        </div>
      </SidebarHeader>
    </Sidebar>
  );
}
