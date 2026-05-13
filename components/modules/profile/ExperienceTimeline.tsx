"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Plus, Building2, GraduationCap, Briefcase } from "lucide-react"
import { Card } from "@/components/ui/card"

interface ExperienceTimelineProps {
  items: any[]
  type: "experience" | "education"
  isEditMode: boolean
}

export function ExperienceTimeline({ items, type, isEditMode }: ExperienceTimelineProps) {
  const Icon = type === "experience" ? Briefcase : GraduationCap

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h3 className="text-xl font-black italic capitalize leading-none">
            {type} <span className="text-primary not-italic">History.</span>
          </h3>
          <p className="text-sm text-muted-foreground font-medium">Your professional journey and academic background.</p>
        </div>
        {isEditMode && (
          <Button variant="outline" size="sm">
            <Plus className="size-4" />
            Add New
          </Button>
        )}
      </div>

      <div className="relative pl-8 space-y-12 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-1 before:bg-gradient-to-b before:from-primary/30 before:via-primary/10 before:to-transparent before:rounded-full">
        {items.map((item, index) => (
          <div key={item.id} className="relative group">
            {/* Timeline Dot */}
            <div className="absolute -left-[27px] top-1.5 w-4 h-4 rounded-full border-4 border-background bg-primary shadow-sm group-hover:scale-125 transition-transform z-10" />

            <Card className="shadow-none space-y-3 p-6 bg-white/50 border border-transparent dark:bg-white/5 group-hover:border-primary transition-all">
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/5 text-primary rounded-2xl flex items-center justify-center shrink-0 border border-primary/10 group-hover:bg-primary group-hover:text-white transition-all">
                    <Icon className="size-6" />
                  </div>
                  <div>
                    <h4 className="font-black text-lg group-hover:text-primary transition-colors leading-tight">{item.title}</h4>
                    <p className="font-bold text-sm text-primary/80">{item.company || item.org}</p>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2 shrink-0">
                  <Badge variant="outline" className="px-3 py-1 uppercase h-7">
                    {item.duration}
                  </Badge>
                  {item.id === "imported" && (
                    <Badge className="bg-[#0A66C2] hover:bg-[#0A66C2] border-none text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded-lg shadow-lg shadow-[#0A66C2]/20">
                      Imported from LinkedIn
                    </Badge>
                  )}
                </div>
              </div>

              <p className="text-sm text-muted-foreground font-medium leading-relaxed max-w-2xl">
                {item.description}
              </p>

              {isEditMode && (
                <div className="pt-2 flex gap-2">
                  <Button variant="secondary" size="sm">Edit Entry</Button>
                  <Button variant="destructive" size="sm">Remove</Button>
                </div>
              )}
            </Card>
          </div>
        ))}
      </div>
    </div>
  )
}
