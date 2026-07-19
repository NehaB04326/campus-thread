"use client"

import { useState, useEffect } from "react"
import { usePathname } from "next/navigation"
import Link from "next/link"
import { Search, Bell, Mail } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { SidebarTrigger } from "@/components/ui/sidebar"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Separator } from "@/components/ui/separator"

const PATH_NAME_MAP: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/jobs": "Job Board",
  "/messages": "Messages",
  "/network": "Alumni Network",
  "/notifications": "Notifications",
  "/profile": "My Profile",
  "/mentorship": "Mentorship",
  "/applications": "My Applications",
  "/mentees": "Mentees",
  "/referral": "Refer a Job",
  "/students": "Students",
  "/companies": "Companies",
  "/tracker": "Placement Tracker",
  "/reports": "Reports",
  "/settings": "Settings",
}

export function TopNavBar() {
  const pathname = usePathname()
  const [unreadCount, setUnreadCount] = useState(0)

  const fetchUnreadCount = async () => {
    try {
      const res = await fetch("/api/notifications/unread-count")
      if (res.ok) {
        const data = await res.json()
        setUnreadCount(data.count)
      }
    } catch (err) {
      // Fail silently for unauthenticated/unloaded states
    }
  }

  useEffect(() => {
    fetchUnreadCount()
    const interval = setInterval(fetchUnreadCount, 5000)
    return () => clearInterval(interval)
  }, [])
  
  const getPageTitle = (path: string) => {
    if (path.startsWith("/jobs/")) return "Job Details"
    return PATH_NAME_MAP[path] || "Overview"
  }

  const pageTitle = getPageTitle(pathname)

  return (
    <header className="sticky top-0 z-50 flex h-16 shrink-0 items-center justify-between gap-4 border-b px-6 transition-[width,height] ease-linear group-has-[[data-collapsible=icon]]/sidebar-wrapper:h-12 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 md:rounded-tl-3xl">
      <div className="flex items-center gap-2">
        <SidebarTrigger className="-ml-1 text-muted-foreground transition-colors shrink-0" />
        <Separator orientation="vertical" className="h-4 !self-center bg-border/80 mx-2" />
        <Breadcrumb className="flex items-center">
          <BreadcrumbList className="gap-2">
            <BreadcrumbItem className="hidden md:block">
              <BreadcrumbLink href="/dashboard">Portal</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator className="hidden md:block opacity-50" />
            <BreadcrumbItem>
              <BreadcrumbPage>{pageTitle}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>

      {/* <div className="flex flex-1 items-center justify-center max-w-md hidden md:flex">
        <div className="relative w-full">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search network, jobs, resources..."
            className="w-full bg-muted/40 pl-9 focus-visible:bg-background transition-all"
          />
        </div>
      </div> */}

      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" className="relative text-muted-foreground hover:text-foreground" asChild>
          <Link href="/messages">
            <Mail className="size-5" />
            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-primary" />
          </Link>
        </Button>
        <Button variant="ghost" size="icon" className="relative text-muted-foreground hover:text-foreground" asChild>
          <Link href="/notifications">
            <Bell className="size-5" />
            {unreadCount > 0 ? (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white font-black text-[8px] size-4 rounded-full flex items-center justify-center animate-in zoom-in-50 duration-300">
                {unreadCount}
              </span>
            ) : (
              <span className="absolute right-2 top-2 flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-red-500" />
              </span>
            )}
          </Link>
        </Button>
        
        <Separator orientation="vertical" className="h-4 !self-center bg-border/80 mx-2" />
        
        <div className="flex items-center gap-2 ml-2">
            <div className="hidden lg:flex flex-col text-right">
                <span className="text-xs font-bold leading-none">DYP University Portal</span>
                <span className="text-[10px] text-muted-foreground">Session 25-26</span>
            </div>
        </div>
      </div>
    </header>
  )
}
