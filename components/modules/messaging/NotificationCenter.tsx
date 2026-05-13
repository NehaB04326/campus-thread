"use client"

import { NotificationItem, Notification } from "./NotificationItem"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { CheckCheck, Settings } from "lucide-react"
import { PageHeader } from "@/components/shared/PageHeader"

const NOTIFICATIONS: Notification[] = [
  { 
    id: "1", 
    type: "connections", 
    text: "Priya Sharma accepted your connection request", 
    time: "10m ago", 
    isUnread: true, 
    sender: { name: "Priya Sharma" } 
  },
  { 
    id: "2", 
    type: "jobs", 
    text: "New job posted by TnP: Infosys Drive", 
    time: "1h ago", 
    isUnread: true, 
    actionLabel: "View Job" 
  },
  { 
    id: "3", 
    type: "system", 
    text: "Your profile was verified by TnP Cell", 
    time: "3h ago", 
    isUnread: false 
  },
  { 
    id: "4", 
    type: "system", 
    text: "Alumni Talk event tomorrow at 3 PM", 
    time: "Yesterday", 
    isUnread: false, 
    actionLabel: "RSVP" 
  },
  { 
    id: "5", 
    type: "mentions", 
    text: "Ankit sent you a message", 
    time: "2d ago", 
    isUnread: false, 
    actionLabel: "Reply",
    sender: { name: "Ankit Kumar" } 
  },
]

export function NotificationCenter() {
  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
      
      <PageHeader
        title="Notifications"
        description="Keep track of your networking and career updates"
      >
        <Button variant="ghost" size="sm" className="rounded-xl font-bold h-10 px-4 text-primary hover:bg-primary/10">
          <CheckCheck className="size-4 mr-2" />
          Mark all as read
        </Button>
        <Button variant="ghost" size="sm" className="size-10 rounded-xl text-muted-foreground hover:bg-muted border-2">
          <Settings className="size-4" />
        </Button>
      </PageHeader>

      {/* Filter Tabs */}
      <Tabs defaultValue="all" className="w-full">
        <TabsList className="bg-muted/50 p-1 h-12 rounded-2xl border-2 border-border/40 gap-1 w-full md:w-fit">
            <TabsTrigger value="all" className="rounded-xl px-6 font-bold h-full data-[state=active]:bg-background data-[state=active]:text-primary text-xs uppercase tracking-widest">All</TabsTrigger>
            <TabsTrigger value="connections" className="rounded-xl px-6 font-bold h-full data-[state=active]:bg-background data-[state=active]:text-primary text-xs uppercase tracking-widest">Connections</TabsTrigger>
            <TabsTrigger value="jobs" className="rounded-xl px-6 font-bold h-full data-[state=active]:bg-background data-[state=active]:text-primary text-xs uppercase tracking-widest">Jobs</TabsTrigger>
            <TabsTrigger value="system" className="rounded-xl px-6 font-bold h-full data-[state=active]:bg-background data-[state=active]:text-primary text-xs uppercase tracking-widest">System</TabsTrigger>
        </TabsList>
      </Tabs>

      {/* List Container */}
      <div className="space-y-3">
        {NOTIFICATIONS.map((notif) => (
          <NotificationItem key={notif.id} notification={notif} />
        ))}
        
        <div className="pt-8 text-center">
            <Button variant="link" className="font-bold text-muted-foreground hover:text-primary transition-colors">
                Show older notifications
            </Button>
        </div>
      </div>

    </div>
  )
}
