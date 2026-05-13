"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Building2, PencilLine, Link } from "lucide-react"

export function ProfileSnapshot() {
  return (
    <div className="rounded-3xl border-2 border-border/40 bg-card/50 p-6 shadow-sm text-center relative overflow-hidden">
      {/* Decorative top background */}
      <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-br from-primary/20 to-primary/5" />
      
      <div className="relative z-10 flex flex-col items-center pt-8">
        <Avatar className="size-24 rounded-2xl border-4 border-background shadow-lg mb-4">
          <AvatarImage src="/avatars/default.jpg" alt="Rahul" />
          <AvatarFallback className="rounded-2xl bg-primary text-primary-foreground text-3xl font-black">
            R
          </AvatarFallback>
        </Avatar>
        
        <h3 className="text-xl font-black tracking-tight mb-1">Rahul Sharma</h3>
        <span className="text-xs font-bold uppercase tracking-widest text-primary mb-4">Class of 2021</span>
        
        <div className="w-full flex items-center justify-center gap-2 bg-muted/50 py-2.5 px-4 rounded-xl mb-4">
            <Building2 className="size-4 text-muted-foreground mr-1" />
            <span className="text-sm font-bold text-foreground">Senior SDE <span className="text-muted-foreground font-medium">at</span> Microsoft</span>
        </div>
        
        <div className="flex w-full items-center gap-3">
            <Button variant="outline" className="flex-1 rounded-xl h-10 font-bold border-2">
              <PencilLine className="size-4 mr-2" />
              Edit Profile
            </Button>
            <Button variant="outline" size="icon" className="shrink-0 h-10 w-10 border-2 rounded-xl text-[#0A66C2] hover:text-[#0A66C2] hover:bg-[#0A66C2]/10 transition-colors">
              <Link className="size-5" />
            </Button>
        </div>
      </div>
    </div>
  )
}
