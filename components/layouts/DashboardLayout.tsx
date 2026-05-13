"use client"

import { AppSidebar } from "@/components/app-sidebar"
import { TopNavBar } from "@/components/shared/TopNavBar"
import {
  SidebarInset,
  SidebarProvider,
} from "@/components/ui/sidebar"
import { useUser } from "@/hooks/use-user"
import { Command } from "lucide-react"

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export function DashboardLayout({
  children,
}: DashboardLayoutProps) {
  const { user } = useUser();
  const role = user.role;
  const userName = user.name;

  return (
    <SidebarProvider>
      <AppSidebar role={role} user={user} />
      <SidebarInset className="bg-background shadow-sm border-l border-t border-border/40 md:rounded-tl-2xl">
        <TopNavBar />
        <main className="flex flex-1 flex-col gap-4 p-4 lg:p-8">
          <div className="flex-1">
            {children}
          </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}
