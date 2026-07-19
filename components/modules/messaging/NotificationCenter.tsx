"use client"

import { useState, useEffect } from "react"
import { NotificationItem, Notification } from "./NotificationItem"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { CheckCheck, Settings, Loader2, BellOff } from "lucide-react"
import { PageHeader } from "@/components/shared/PageHeader"

function formatRelativeTime(dateString: string) {
  try {
    const now = new Date()
    const date = new Date(dateString)
    const diffMs = now.getTime() - date.getTime()
    const diffSecs = Math.floor(diffMs / 1000)
    const diffMins = Math.floor(diffSecs / 60)
    const diffHours = Math.floor(diffMins / 60)
    const diffDays = Math.floor(diffHours / 24)

    if (diffSecs < 60) return "Just now"
    if (diffMins < 60) return `${diffMins}m ago`
    if (diffHours < 24) return `${diffHours}h ago`
    if (diffDays === 1) return "Yesterday"
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric" })
  } catch {
    return "Some time ago"
  }
}

export function NotificationCenter() {
  const [notifications, setNotifications] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState("all")

  const fetchNotifications = async (showLoading = false) => {
    if (showLoading) setLoading(true)
    try {
      const res = await fetch("/api/notifications")
      if (res.ok) {
        const data = await res.json()
        setNotifications(data)
      }
    } catch (err) {
      console.error("Error fetching notifications:", err)
    } finally {
      if (showLoading) setLoading(false)
    }
  }

  useEffect(() => {
    fetchNotifications(true)

    // Poll for new notifications every 5 seconds
    const interval = setInterval(() => {
      fetchNotifications(false)
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  const handleMarkAllRead = async () => {
    try {
      const res = await fetch("/api/notifications", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
      })
      if (res.ok) {
        setNotifications((prev) =>
          prev.map((n) => ({ ...n, isUnread: false }))
        )
      }
    } catch (err) {
      console.error("Error marking notifications as read:", err)
    }
  }

  // Filter list
  const filteredNotifications = notifications.filter((notif) => {
    if (activeTab === "all") return true
    return notif.type === activeTab
  })

  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
      
      <PageHeader
        title="Notifications"
        description="Keep track of your networking and career updates"
      >
        <Button 
          variant="ghost" 
          size="sm" 
          className="rounded-xl font-bold h-10 px-4 text-primary hover:bg-primary/10"
          onClick={handleMarkAllRead}
          disabled={notifications.filter(n => n.isUnread).length === 0}
        >
          <CheckCheck className="size-4 mr-2" />
          Mark all as read
        </Button>
        <Button variant="ghost" size="sm" className="size-10 rounded-xl text-muted-foreground hover:bg-muted border-2">
          <Settings className="size-4" />
        </Button>
      </PageHeader>

      {/* Filter Tabs */}
      <Tabs defaultValue="all" className="w-full" onValueChange={setActiveTab}>
        <TabsList className="bg-muted/50 p-1 h-12 rounded-2xl border-2 border-border/40 gap-1 w-full md:w-fit">
            <TabsTrigger value="all" className="rounded-xl px-6 font-bold h-full data-[state=active]:bg-background data-[state=active]:text-primary text-xs uppercase tracking-widest">All</TabsTrigger>
            <TabsTrigger value="connections" className="rounded-xl px-6 font-bold h-full data-[state=active]:bg-background data-[state=active]:text-primary text-xs uppercase tracking-widest">Connections</TabsTrigger>
            <TabsTrigger value="jobs" className="rounded-xl px-6 font-bold h-full data-[state=active]:bg-background data-[state=active]:text-primary text-xs uppercase tracking-widest">Jobs</TabsTrigger>
            <TabsTrigger value="system" className="rounded-xl px-6 font-bold h-full data-[state=active]:bg-background data-[state=active]:text-primary text-xs uppercase tracking-widest">System</TabsTrigger>
        </TabsList>
      </Tabs>

      {/* List Container */}
      <div className="space-y-3">
        {loading ? (
          <div className="flex justify-center items-center py-12">
            <Loader2 className="size-8 animate-spin text-primary" />
          </div>
        ) : filteredNotifications.length > 0 ? (
          filteredNotifications.map((notif) => {
            const mappedNotif: Notification = {
              id: notif.id,
              type: notif.type as any,
              text: notif.text,
              time: formatRelativeTime(notif.createdAt),
              isUnread: notif.isUnread,
              actionLabel: notif.actionUrl ? "View" : undefined,
            }
            return <NotificationItem key={notif.id} notification={mappedNotif} />
          })
        ) : (
          <div className="flex flex-col items-center justify-center py-12 text-center border-2 border-dashed border-border/40 rounded-3xl bg-card/20 space-y-3">
            <BellOff className="size-10 text-muted-foreground/30" />
            <p className="text-sm font-bold text-muted-foreground">No notifications in this category.</p>
          </div>
        )}
      </div>

    </div>
  )
}
