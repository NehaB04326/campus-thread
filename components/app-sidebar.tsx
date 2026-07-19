"use client"

import * as React from "react"
import {
  LayoutDashboard,
  UserCircle,
  Users,
  Briefcase,
  FileText,
  GraduationCap,
  Bell,
  Building2,
  BarChart3,
  PieChart,
  Settings,
  Mail,
} from "lucide-react"

import { NavMain } from "@/components/nav-main"
import { NavUser } from "@/components/nav-user"
import Image from "next/image"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import Link from "next/link"

// Role-based Nav Configuration
const NAV_CONFIG = {
  student: [
    { title: "Dashboard", url: "/dashboard", icon: LayoutDashboard },
    { title: "My Profile", url: "/profile", icon: UserCircle },
    { title: "Alumni Network", url: "/network", icon: Users },
    { title: "Job Board", url: "/jobs", icon: Briefcase },
    { title: "My Applications", url: "/applications", icon: FileText },
    { title: "Mentorship", url: "/mentorship", icon: GraduationCap },
    { title: "Notifications", url: "/notifications", icon: Bell },
  ],
  alumni: [
    { title: "Dashboard", url: "/dashboard", icon: LayoutDashboard },
    { title: "My Profile", url: "/profile", icon: UserCircle },
    { title: "Mentees", url: "/mentees", icon: GraduationCap },
    { title: "Refer a Job", url: "/referral", icon: Briefcase },
    { title: "Network", url: "/network", icon: Users },
    { title: "Messages", url: "/messages", icon: Mail },
    { title: "Settings", url: "/settings", icon: Settings },
  ],
  tnp: [
    { title: "Dashboard", url: "/dashboard", icon: LayoutDashboard },
    { title: "Students", url: "/students", icon: Users },
    { title: "Companies", url: "/companies", icon: Building2 },
    { title: "Job Posts", url: "/jobs", icon: Briefcase },
    { title: "Placement Tracker", url: "/tracker", icon: BarChart3 },
    { title: "Reports", url: "/reports", icon: PieChart },
    { title: "Settings", url: "/settings", icon: Settings },
  ],
  recruiter: [
    { title: "Dashboard", url: "/dashboard", icon: LayoutDashboard },
    { title: "Job Posts", url: "/jobs", icon: Briefcase },
    { title: "Candidates", url: "/students", icon: Users },
    { title: "Settings", url: "/settings", icon: Settings },
  ],
  hod: [
    { title: "Dashboard", url: "/dashboard", icon: LayoutDashboard },
    { title: "Students", url: "/students", icon: Users },
    { title: "Placement Tracker", url: "/tracker", icon: BarChart3 },
    { title: "Reports", url: "/reports", icon: PieChart },
    { title: "Settings", url: "/settings", icon: Settings },
  ],
};

interface AppSidebarProps extends React.ComponentProps<typeof Sidebar> {
  role: "student" | "alumni" | "tnp" | "hod" | "recruiter" | "admin";
  user: any;
}

export function AppSidebar({ role, user, ...props }: AppSidebarProps) {
  const isStudent = role === "student";
  const studentProfile = user?.studentProfile;
  const isProfileIncomplete = isStudent && (
    !studentProfile ||
    !studentProfile.department ||
    !studentProfile.batch ||
    !studentProfile.branch ||
    !studentProfile.location ||
    !studentProfile.about ||
    !user.phone ||
    !user.rollNumber
  );

  const navItems = NAV_CONFIG[role as keyof typeof NAV_CONFIG] || NAV_CONFIG.student;

  return (
    <Sidebar variant="inset" className="border-r-0" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <Link href="/dashboard">
                <div className="flex aspect-square size-9 items-center justify-center overflow-hidden rounded-lg border">
                  <Image 
                    src="/Logo.png" 
                    alt="CampusThread Logo" 
                    width={36} 
                    height={36} 
                    className="object-contain"
                  />
                </div>
                <div className="grid flex-1 text-left">
                  <span className="truncate font-black tracking-tighter text-foreground text-lg">CampusThread</span>
                  <span className="truncate text-[10px] font-bold text-muted-foreground uppercase tracking-widest leading-none">Institutional Portal</span>
                </div>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      
      <SidebarContent>
        <NavMain 
            items={navItems.map(item => ({
                title: item.title,
                url: item.url,
                icon: <item.icon className="size-4" />,
                disabled: isProfileIncomplete && item.title !== "Dashboard",
            }))} 
        />
      </SidebarContent>

      <SidebarFooter>
        <NavUser 
            user={{
                ...user,
                role: role
            }} 
        />
      </SidebarFooter>
    </Sidebar>
  )
}
