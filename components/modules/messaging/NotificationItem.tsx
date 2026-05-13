"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Bell, Briefcase, UserCheck, CalendarDays, MessageSquare } from "lucide-react"

export interface Notification {
  id: string
  type: "connections" | "jobs" | "system" | "mentions"
  text: string
  time: string
  isUnread: boolean
  actionLabel?: string
  sender?: {
    name: string
    avatar?: string
  }
}

interface NotificationItemProps {
  notification: Notification
}

const TYPE_ICONS = {
  connections: { icon: UserCheck, color: "text-blue-500", bg: "bg-blue-500/10" },
  jobs: { icon: Briefcase, color: "text-green-500", bg: "bg-green-500/10" },
  system: { icon: Bell, color: "text-orange-500", bg: "bg-orange-500/10" },
  mentions: { icon: MessageSquare, color: "text-purple-500", bg: "bg-purple-500/10" },
}

export function NotificationItem({ notification }: NotificationItemProps) {
  const meta = TYPE_ICONS[notification.type]

  return (
    <div className={`
        group relative flex items-start gap-4 p-5 rounded-2xl transition-all duration-300 border-2
        ${notification.isUnread 
            ? 'bg-card border-primary/20 shadow-md ring-4 ring-primary/5' 
            : 'bg-card/10 border-transparent hover:border-border/60 hover:bg-card/20'}
    `}>
      {/* Unread Dot */}
      {notification.isUnread && (
        <div className="absolute top-6 left-2 size-2 bg-primary rounded-full" />
      )}

      {/* Avatar/Icon Container */}
      <div className="shrink-0 relative">
        {notification.sender ? (
            <Avatar className="size-11 rounded-xl border-2 border-background shadow-sm">
                <AvatarFallback className="bg-primary/10 text-primary font-black">
                    {notification.sender.name.charAt(0)}
                </AvatarFallback>
            </Avatar>
        ) : (
            <div className={`size-11 rounded-xl flex items-center justify-center ${meta.bg}`}>
                <meta.icon className={`size-5 ${meta.color}`} />
            </div>
        )}
        
        {/* Type Overlay Icon (Small) */}
        {notification.sender && (
            <div className={`absolute -bottom-1 -right-1 size-5 rounded-lg border-2 border-background flex items-center justify-center shadow-sm ${meta.bg}`}>
                <meta.icon className={`size-2.5 ${meta.color}`} />
            </div>
        )}
      </div>

      <div className="flex-1 space-y-2.5">
        <div className="flex flex-col gap-0.5">
            <p className={`text-sm tracking-tight leading-relaxed ${notification.isUnread ? 'font-black' : 'font-semibold text-muted-foreground'}`}>
                {notification.text}
            </p>
            <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground opacity-60">
                {notification.time}
            </span>
        </div>

        {notification.actionLabel && (
            <Button variant="outline" className="h-8 rounded-lg font-black text-[10px] uppercase tracking-widest border-2 hover:bg-primary hover:text-white hover:border-primary transition-all">
                {notification.actionLabel}
            </Button>
        )}
      </div>

      <div className="shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
          <Button variant="ghost" size="icon" className="size-8 rounded-lg text-muted-foreground hover:bg-muted">
              <span className="size-1 rounded-full bg-muted-foreground m-0.5" />
              <span className="size-1 rounded-full bg-muted-foreground m-0.5" />
              <span className="size-1 rounded-full bg-muted-foreground m-0.5" />
          </Button>
      </div>
    </div>
  )
}
