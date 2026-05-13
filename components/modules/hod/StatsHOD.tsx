"use client"

import { Users, FileCheck, Banknote, Globe } from "lucide-react"

export function StatsHOD() {
  const stats = [
    { label: "Total Students", value: "1,240", icon: Users, color: "text-blue-500", bg: "bg-blue-500/10" },
    { label: "Placed Students", value: "876", sub: "70.6%", icon: FileCheck, color: "text-green-500", bg: "bg-green-500/10" },
    { label: "Avg Package", value: "₹6.1", suffix: "LPA", icon: Banknote, color: "text-primary", bg: "bg-primary/10" },
    { label: "Alumni Network", value: "3,200", icon: Globe, color: "text-purple-500", bg: "bg-purple-500/10" },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat) => (
        <div key={stat.label} className="rounded-3xl border-2 border-border/40 bg-card/50 p-6 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className={`p-2 rounded-2xl ${stat.bg}`}>
              <stat.icon className={`size-6 ${stat.color}`} />
            </div>
            {stat.sub && (
              <span className="text-xs font-black px-2 py-1 rounded-full bg-green-500/10 text-green-600 border border-green-500/20">
                {stat.sub}
              </span>
            )}
          </div>
          <div className="space-y-1">
            <p className="text-xs font-black uppercase tracking-widest text-muted-foreground">{stat.label}</p>
            <div className="flex items-baseline gap-1">
              <h3 className="text-3xl font-black tracking-tight">{stat.value}</h3>
              {stat.suffix && <span className="text-sm font-bold text-muted-foreground">{stat.suffix}</span>}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
