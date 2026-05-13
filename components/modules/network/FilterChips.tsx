"use client"

import { Badge } from "@/components/ui/badge"

const FILTERS = [
  {
    category: "Batch Year",
    options: ["All", "2024", "2023", "2022", "2021", "2020", "< 2020"]
  },
  {
    category: "Department",
    options: ["All", "CSE", "IT", "Mechanical", "Civil", "Electronics"]
  },
  {
    category: "Location",
    options: ["All", "Bangalore", "Pune", "Mumbai", "Hyderabad", "Remote"]
  },
  {
    category: "Sector",
    options: ["All", "FAANG", "Startup", "PSU", "Core"]
  }
]

export function FilterChips() {
  return (
    <div className="space-y-4">
      {FILTERS.map((filter) => (
        <div key={filter.category} className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
          <span className="text-xs font-black uppercase tracking-widest text-muted-foreground min-w-[100px]">
            {filter.category}
          </span>
          <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0 hide-scrollbar mask-edges">
            {filter.options.map((option, idx) => (
              <Badge 
                key={option} 
                variant={idx === 0 ? "default" : "secondary"}
                className={`cursor-pointer shrink-0 rounded-lg px-3 py-1 font-bold ${idx === 0 ? "hover:bg-primary/90 shadow-sm text-white bg-primary" : "bg-card/60 hover:bg-muted border border-border/40 text-foreground"}`}
              >
                {option}
              </Badge>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
