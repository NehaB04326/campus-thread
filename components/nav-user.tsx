"use client"

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar"
import { 
  LogOut, 
  UserCircle,
  Sun,
  Moon
} from "lucide-react"

const ROLE_COLORS: Record<string, string> = {
  student: "bg-green-500",
  alumni: "bg-blue-500",
  tnp: "bg-orange-500",
  hod: "bg-purple-500",
  recruiter: "bg-red-500",
  admin: "bg-gray-500",
};

import { useUser, RoleId } from "@/hooks/use-user"
import { useTheme } from "next-themes"

export function NavUser({
  user,
}: {
  user: {
    name: string
    email: string
    avatar: string
    role: string
  }
}) {
  const { isMobile } = useSidebar()
  const { setRole } = useUser()
  const { theme, setTheme, resolvedTheme } = useTheme()
  const roleColor = ROLE_COLORS[user.role.toLowerCase()] || "bg-gray-500";

  const isDark = resolvedTheme === "dark"

  return (
    <SidebarMenu className="gap-2">
      {/* 1. Role Switcher Dropdown */}
      <SidebarMenuItem>
        <Select value={user.role} onValueChange={(value) => setRole(value as RoleId)}>
            <SelectTrigger className="!h-11 w-full bg-white !border border-gray-200 dark:bg-background dark:border-background">
                <UserCircle className="size-5 text-muted-foreground shrink-0" />
                <span className="font-bold flex-1 text-left text-zinc-700 dark:text-zinc-300 group-data-[collapsible=icon]:hidden capitalize">
                    <SelectValue />
                </span>
            </SelectTrigger>
            <SelectContent className="rounded-xl" side={isMobile ? "bottom" : "right"} align="start" sideOffset={4}>
                <SelectItem value="student" className="rounded-lg cursor-pointer font-medium py-2.5">Student</SelectItem>
                <SelectItem value="alumni" className="rounded-lg cursor-pointer font-medium py-2.5">Alumni</SelectItem>
                <SelectItem value="tnp" className="rounded-lg cursor-pointer font-medium py-2.5">TnP Cell</SelectItem>
                <SelectItem value="hod" className="rounded-lg cursor-pointer font-medium py-2.5">HOD / Principal</SelectItem>
                <SelectItem value="recruiter" className="rounded-lg cursor-pointer font-medium py-2.5">Recruiter</SelectItem>
                <SelectItem value="admin" className="rounded-lg cursor-pointer font-medium py-2.5">Admin</SelectItem>
            </SelectContent>
        </Select>
      </SidebarMenuItem>

      {/* 2. Theme Toggle */}
      <SidebarMenuItem>
        <SidebarMenuButton
            size="lg"
            onClick={() => setTheme(isDark ? "light" : "dark")}
            className="!h-11 w-full rounded-full border border-gray-200 bg-white dark:bg-background dark:border-background"
        >
            {isDark ? (
                <Moon className="size-5 mr-1" />
            ) : (
                <Sun className="size-5 mr-1" />
            )}
            <span className="font-bold flex-1 text-left text-zinc-700 dark:text-zinc-300 group-data-[collapsible=icon]:hidden">
                {isDark ? "Dark Mode" : "Light Mode"}
            </span>
            <div className="w-10 h-5 rounded-full bg-muted border flex items-center p-0.5 shadow-inner ml-auto group-data-[collapsible=icon]:hidden relative">
                <div className={`size-4 rounded-full bg-background shadow-sm border border-border/50 transition-transform duration-200 ${isDark ? 'translate-x-5' : 'translate-x-0'}`}></div>
            </div>
        </SidebarMenuButton>
      </SidebarMenuItem>

      {/* 3. Sign Out Button */}
      <SidebarMenuItem>
        <SidebarMenuButton
            size="lg"
            className="h-11 rounded-full border border-red-200 dark:border-red-900/50 bg-red-50 dark:bg-red-950/20 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30 hover:text-red-700 dark:hover:text-red-300 w-full group transition-colors"
        >
            <LogOut className="size-5 mr-1 group-hover:scale-105 transition-transform" />
            <span className="font-bold flex-1 text-left group-data-[collapsible=icon]:hidden">
                Sign Out
            </span>
        </SidebarMenuButton>
      </SidebarMenuItem>

      {/* 4. User Profile Card */}
      <SidebarMenuItem className="mt-2">
        <div className="flex items-center gap-3 w-full p-2 rounded-3xl bg-muted/40 border group-data-[collapsible=icon]:p-0 group-data-[collapsible=icon]:bg-transparent">
            <Avatar className="h-10 w-10 shrink-0 rounded-full bg-background">
                <AvatarImage src={user.avatar} alt={user.name} />
                <AvatarFallback className="bg-primary/10 text-primary font-bold">
                    {user.name.charAt(0)}
                </AvatarFallback>
            </Avatar>
            <div className="grid flex-1 text-left text-sm leading-tight group-data-[collapsible=icon]:hidden overflow-hidden">
                <span className="truncate font-bold text-foreground text-base tracking-tight">{user.name}</span>
                <div className="flex items-center gap-1.5 capitalize text-[11px] font-bold tracking-tight">
                    <span className="text-muted-foreground truncate">{user.role}</span>
                </div>
            </div>
        </div>
      </SidebarMenuItem>
    </SidebarMenu>
  )
}
