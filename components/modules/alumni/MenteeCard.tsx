"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MessageSquare } from "lucide-react"

interface MenteeCardProps {
  name: string
  department: string
  year: string
  lastInteraction: string
  status: "Active" | "Pending"
  avatarUrl?: string
}

export function MenteeCard({
  name,
  department,
  year,
  lastInteraction,
  status,
  avatarUrl,
}: MenteeCardProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-xl border bg-card hover:shadow-md transition-shadow gap-4">
      <div className="flex items-center gap-4">
        <Avatar className="size-12 rounded-full border-2 border-primary/10">
          <AvatarImage src={avatarUrl} alt={name} />
          <AvatarFallback className="font-bold text-primary bg-primary/10">
            {name.charAt(0)}
          </AvatarFallback>
        </Avatar>
        <div className="grid gap-1">
          <div className="flex items-center gap-2">
            <span className="font-bold text-foreground text-base tracking-tight leading-none">{name}</span>
            <Badge 
              variant={status === "Active" ? "default" : "secondary"}
              className={`text-[10px] px-2 py-0 h-5 ${status === "Active" ? "bg-primary text-primary-foreground hover:bg-primary/90" : "bg-muted text-muted-foreground hover:bg-muted"}`}
            >
              {status}
            </Badge>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground font-medium">
            <span>{department}</span>
            <span className="w-1 h-1 rounded-full bg-muted-foreground/50" />
            <span>Class of {year}</span>
          </div>
          <div className="text-xs font-semibold text-muted-foreground/70 mt-0.5">
            Last interaction: {lastInteraction}
          </div>
        </div>
      </div>
      <Button size="sm" variant="outline" className="font-bold rounded-lg shrink-0">
        <MessageSquare className="size-4 mr-2" />
        Message
      </Button>
    </div>
  )
}
