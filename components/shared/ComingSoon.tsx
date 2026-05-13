"use client"

import { Clock } from "lucide-react"

interface ComingSoonProps {
  title: string
  description?: string
}

export function ComingSoon({ title, description }: ComingSoonProps) {
  return (
    <div className="flex-1 rounded-3xl border-2 border-dashed border-border/60 bg-white/50 dark:bg-black/20 min-h-[500px] flex items-center justify-center p-8 animate-in fade-in duration-1000">
      <div className="max-w-md text-center space-y-6">
        <div className="w-20 h-20 bg-primary/10 text-primary rounded-3xl flex items-center justify-center mx-auto shadow-sm border border-primary/20">
          <Clock className="size-10" />
        </div>
        <div className="space-y-2">
          <h3 className="text-2xl font-black tracking-tight">
            {title} Module <span className="text-primary italic text-lg ml-1">Coming Soon</span>
          </h3>
          <p className="text-muted-foreground font-medium text-sm leading-relaxed">
            {description || "We're currently building this feature to provide you with the best professional networking experience. Stay tuned for updates!"}
          </p>
        </div>
        <div className="pt-4">
            <div className="h-1.5 w-48 bg-muted rounded-full mx-auto overflow-hidden">
                <div className="h-full bg-primary/40 w-1/3 rounded-full animate-progress" />
            </div>
            <p className="text-[10px] text-muted-foreground mt-2 uppercase tracking-widest font-bold">Development in progress</p>
        </div>
      </div>
    </div>
  )
}
