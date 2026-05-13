"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Check, X } from "lucide-react"

interface ConnectionRequestProps {
  name: string
  detail: string
  avatarUrl?: string
}

export function ConnectionRequest({ name, detail, avatarUrl }: ConnectionRequestProps) {
  return (
    <div className="flex items-center justify-between p-3 rounded-2xl border bg-card hover:bg-muted/30 transition-colors gap-3">
      <div className="flex items-center gap-3">
        <Avatar className="size-10 rounded-full border shadow-sm">
          <AvatarImage src={avatarUrl} alt={name} />
          <AvatarFallback className="font-bold text-primary bg-primary/10 text-xs">
            {name.charAt(0)}
          </AvatarFallback>
        </Avatar>
        <div className="flex flex-col">
          <span className="font-bold text-sm text-foreground leading-tight">{name}</span>
          <span className="text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">{detail}</span>
        </div>
      </div>
      <div className="flex items-center gap-1.5 shrink-0">
        <Button size="icon" variant="outline" className="size-8 rounded-full border-2 hover:bg-green-50 hover:text-green-600 hover:border-green-200 text-muted-foreground transition-colors">
          <Check className="size-4" />
        </Button>
        <Button size="icon" variant="outline" className="size-8 rounded-full border-2 hover:bg-red-50 hover:text-red-600 hover:border-red-200 text-muted-foreground transition-colors">
          <X className="size-4" />
        </Button>
      </div>
    </div>
  )
}
