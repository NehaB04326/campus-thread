"use client"

import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { CalendarDays, Video, MapPin, Search } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export function InterviewForm() {
  return (
    <div className="space-y-4 rounded-3xl border-2 border-border/40 bg-card/50 p-6 shadow-sm">
      <div className="flex items-center gap-2 mb-2">
          <div className="p-1.5 bg-orange-500/10 rounded-lg">
              <CalendarDays className="size-4 text-orange-500" />
          </div>
          <h3 className="text-lg font-black tracking-tight">Schedule Interview</h3>
      </div>

      <div className="space-y-4">
        {/* Candidate Search */}
        <div className="space-y-1.5">
            <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Candidate</label>
            <div className="relative group">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                <Input className="h-11 pl-10 rounded-xl border-2 border-border/40 bg-background font-bold" placeholder="Search candidate..." />
            </div>
        </div>

        {/* Date & Time (Simplified for UI Demo) */}
        <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
                <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Date</label>
                <div className="relative">
                    <Input className="h-11 rounded-xl border-2 border-border/40 bg-background font-bold" type="date" />
                </div>
            </div>
            <div className="space-y-1.5">
                <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Time</label>
                <Input className="h-11 rounded-xl border-2 border-border/40 bg-background font-bold" type="time" />
            </div>
        </div>

        {/* Mode Select */}
        <div className="space-y-1.5">
            <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Mode</label>
            <Select defaultValue="online">
                <SelectTrigger className="h-11 rounded-xl border-2 border-border/40 bg-background font-bold">
                    <SelectValue placeholder="Select mode" />
                </SelectTrigger>
                <SelectContent className="rounded-xl border-2 shadow-xl">
                    <SelectItem value="online">
                        <div className="flex items-center gap-2">
                            <Video className="size-4 text-blue-500" />
                            <span>Online (Meet/Zoom)</span>
                        </div>
                    </SelectItem>
                    <SelectItem value="offline">
                        <div className="flex items-center gap-2">
                            <MapPin className="size-4 text-orange-500" />
                            <span>In-Person (Campus)</span>
                        </div>
                    </SelectItem>
                </SelectContent>
            </Select>
        </div>

        {/* Notes */}
        <div className="space-y-1.5">
            <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Internal Notes</label>
            <textarea 
                className="w-full min-h-[80px] p-3 rounded-xl border-2 border-border/40 bg-background font-bold text-sm focus:outline-none focus:border-primary/40 focus:ring-4 focus:ring-primary/10 transition-all"
                placeholder="Interview instructions..."
            />
        </div>

        <Button className="w-full h-12 rounded-xl font-black shadow-lg shadow-primary/10 transition-transform active:scale-95">
            Book Interview Slot
        </Button>
      </div>
    </div>
  )
}
