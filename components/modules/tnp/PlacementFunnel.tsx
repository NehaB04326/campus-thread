"use client"

import { Filter } from "lucide-react"

const FUNNEL_DATA = [
  { stage: "Eligible Students", value: 420, max: 420, color: "bg-blue-200 text-blue-800" },
  { stage: "Applied", value: 310, max: 420, color: "bg-blue-300 text-blue-900" },
  { stage: "Shortlisted", value: 180, max: 420, color: "bg-blue-400 text-white" },
  { stage: "Interview", value: 95, max: 420, color: "bg-primary/80 text-primary-foreground" },
  { stage: "Offered", value: 67, max: 420, color: "bg-primary text-primary-foreground shadow-lg" },
]

export function PlacementFunnel() {
  return (
    <div className="space-y-6 rounded-3xl border-2 border-border/40 bg-card/50 p-6 shadow-sm">
      <div className="flex items-center gap-2 px-1">
        <Filter className="size-5 text-primary" />
        <h3 className="text-xl font-black tracking-tight">Placement Funnel</h3>
      </div>
      
      <div className="space-y-4 px-2">
        {FUNNEL_DATA.map((item, index) => {
          const percentage = Math.round((item.value / item.max) * 100);
          
          return (
            <div key={index} className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between text-sm font-bold">
                <span className="text-foreground tracking-tight">{item.stage}</span>
                <span className="text-muted-foreground">{item.value} / {item.max}</span>
              </div>
              <div className="w-full h-8 bg-muted/50 rounded-xl overflow-hidden flex items-center border border-border/40 relative">
                <div 
                  className={`h-full ${item.color} flex items-center px-3 font-black text-xs transition-all duration-1000 ease-out`}
                  style={{ width: `${percentage}%` }}
                >
                    <span className="absolute right-0 top-0 bottom-0 pr-3 flex items-center justify-end font-bold text-[10px] text-muted-foreground">
                        {percentage}% Conversion
                    </span>
                    {percentage > 15 && `${percentage}%`}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
