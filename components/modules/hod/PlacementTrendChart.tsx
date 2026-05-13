"use client"

import { Filter } from "lucide-react"

export function PlacementTrendChart() {
  return (
    <div className="space-y-6 rounded-3xl border-2 border-border/40 bg-card/50 p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
            <div className="p-1.5 bg-primary/10 rounded-lg">
                <Filter className="size-4 text-primary" />
            </div>
            <h3 className="text-lg font-black tracking-tight">Placement Trends (5Y)</h3>
        </div>
        <div className="flex gap-4">
            <div className="flex items-center gap-1.5">
                <div className="size-2 rounded-full bg-primary" />
                <span className="text-[10px] font-bold text-muted-foreground uppercase">CSE</span>
            </div>
            <div className="flex items-center gap-1.5">
                <div className="size-2 rounded-full bg-blue-400" />
                <span className="text-[10px] font-bold text-muted-foreground uppercase">IT</span>
            </div>
            <div className="flex items-center gap-1.5">
                <div className="size-2 rounded-full bg-orange-400" />
                <span className="text-[10px] font-bold text-muted-foreground uppercase">MECH</span>
            </div>
        </div>
      </div>

      <div className="relative h-64 w-full pt-4">
        {/* Y-Axis Labels */}
        <div className="absolute left-0 inset-y-0 flex flex-col justify-between text-[10px] font-bold text-muted-foreground pr-2 pb-6 border-r-2 border-border/20">
            <span>100%</span>
            <span>75%</span>
            <span>50%</span>
            <span>25%</span>
            <span>0%</span>
        </div>

        {/* X-Axis Labels */}
        <div className="absolute bottom-0 inset-x-0 flex justify-between text-[10px] font-bold text-muted-foreground pl-10">
            <span>2020</span>
            <span>2021</span>
            <span>2022</span>
            <span>2023</span>
            <span>2024</span>
        </div>

        {/* Chart Content */}
        <div className="absolute inset-x-0 top-0 bottom-6 ml-10">
            <svg className="w-full h-full overflow-visible" preserveAspectRatio="none">
                {/* Grid Lines */}
                {[0, 25, 50, 75, 100].map(val => (
                    <line 
                        key={val} 
                        x1="0" 
                        y1={`${100 - val}%`} 
                        x2="100%" 
                        y2={`${100 - val}%`} 
                        stroke="currentColor" 
                        strokeWidth="1" 
                        className="text-border/30"
                        strokeDasharray="4 4" 
                    />
                ))}

                {/* CSE Line (Primary) */}
                <path 
                    d="M 0 40 Q 25 35, 50 20 T 100 5" 
                    fill="none" 
                    stroke="var(--primary)" 
                    strokeWidth="3" 
                    strokeLinecap="round"
                    className="drop-shadow-sm" 
                    style={{ vectorEffect: 'non-scaling-stroke' }}
                />
                
                {/* IT Line */}
                <path 
                    d="M 0 55 Q 25 45, 50 40 T 100 25" 
                    fill="none" 
                    stroke="#60a5fa" 
                    strokeWidth="3" 
                    strokeLinecap="round"
                    className="drop-shadow-sm" 
                    style={{ vectorEffect: 'non-scaling-stroke' }}
                />

                {/* MECH Line */}
                <path 
                    d="M 0 80 Q 25 75, 50 85 T 100 65" 
                    fill="none" 
                    stroke="#fb923c" 
                    strokeWidth="3" 
                    strokeLinecap="round"
                    className="drop-shadow-sm" 
                    style={{ vectorEffect: 'non-scaling-stroke' }}
                />

                {/* Data Points (Markers) */}
                {[0, 25, 50, 75, 100].map(x => (
                    <circle key={`cse-${x}`} cx={`${x}%`} cy={`${Math.random() * 20 + 5}%`} r="3" fill="var(--primary)" />
                ))}
            </svg>
        </div>
      </div>
    </div>
  )
}
