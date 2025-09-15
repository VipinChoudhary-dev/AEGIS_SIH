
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
import { Award, HeartPulse, LogOut, PanelLeft, MessageSquareWarning, Phone, Globe } from "lucide-react";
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

// This is a placeholder for the actual props that would be passed from the main client component
interface DashboardSidebarProps {
  onPsychoSafetyToggle?: (enabled: boolean) => void;
  onIssueNft?: () => void;
  onSos?: () => void;
}


export function DashboardSidebar({ onPsychoSafetyToggle, onIssueNft, onSos }: DashboardSidebarProps) {
  const { toggleSidebar, state } = useSidebar();
  const searchParams = useSearchParams();
  const username = searchParams.get("username") || "Guest";

  const handleEmergencyCall = () => {
    console.log("Simulating emergency call to police...");
    alert("Simulating emergency call to police...");
  }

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
              <SidebarGroupLabel>Safety Tools</SidebarGroupLabel>
              <SidebarMenu>
                 <SidebarMenuItem>
                   <SidebarMenuButton 
                     onClick={() => onPsychoSafetyToggle?.(true)} 
                     tooltip="Enable Psycho-Safety"
                   >
                     <HeartPulse />
                     <span>Psycho-Safety</span>
                   </SidebarMenuButton>
                 </SidebarMenuItem>
                 <SidebarMenuItem>
                   <SidebarMenuButton onClick={onIssueNft} tooltip="Issue Collectible">
                     <Award />
                     <span>Issue Collectible</span>
                   </SidebarMenuButton>
                 </SidebarMenuItem>
                  <SidebarMenuItem>
                   <SidebarMenuButton onClick={onSos} tooltip="Send SOS Alert">
                     <MessageSquareWarning />
                     <span>Send SOS</span>
                   </SidebarMenuButton>
                 </SidebarMenuItem>
                 <SidebarMenuItem>
                   <SidebarMenuButton onClick={handleEmergencyCall} tooltip="Emergency Call">
                     <Phone />
                     <span>Emergency Call</span>
                   </SidebarMenuButton>
                 </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroup>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarGroup>
                <SidebarGroupLabel>Settings</SidebarGroupLabel>
                 <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                         <SidebarMenuButton tooltip="Select Language">
                            <Globe />
                            <span>Language</span>
                        </SidebarMenuButton>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="w-56 ml-2">
                        <DropdownMenuLabel>Select a Language</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem>English</DropdownMenuItem>
                        <DropdownMenuItem>Hindi</DropdownMenuItem>
                        <DropdownMenuItem>Assamese</DropdownMenuItem>
                        <DropdownMenuItem>Bengali</DropdownMenuItem>
                        <DropdownMenuItem>Manipuri (Meitei)</DropdownMenuItem>
                        <DropdownMenuItem>Mizo</DropdownMenuItem>
                        <DropdownMenuItem>Khasi</DropdownMenuItem>
                        <DropdownMenuItem>Garo</DropdownMenuItem>
                        <DropdownMenuItem>Nagamese</DropdownMenuItem>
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
            <span className="text-xs text-muted-foreground">Safe &#x2022; Verified</span>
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
