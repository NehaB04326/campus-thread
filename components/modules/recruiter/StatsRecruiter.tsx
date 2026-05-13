"use client"

import { Briefcase, Users, UserCheck, CalendarDays } from "lucide-react"

export function StatsRecruiter() {
  const stats = [
    { label: "Jobs Posted", value: "4", icon: Briefcase, color: "text-primary", bg: "bg-primary/10" },
    { label: "Total Applicants", value: "234", icon: Users, color: "text-blue-500", bg: "bg-blue-500/10" },
    { label: "Shortlisted", value: "67", icon: UserCheck, color: "text-green-500", bg: "bg-green-500/10" },
    { label: "Interviews", value: "23", icon: CalendarDays, color: "text-orange-500", bg: "bg-orange-500/10" },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat) => (
        <div key={stat.label} className="rounded-3xl border-2 border-border/40 bg-card/50 p-6 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className={`p-2 rounded-2xl ${stat.bg}`}>
              <stat.icon className={`size-6 ${stat.color}`} />
            </div>
            <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Active</span>
          </div>
          <div className="space-y-1">
            <p className="text-xs font-black uppercase tracking-widest text-muted-foreground">{stat.label}</p>
            <h3 className="text-3xl font-black tracking-tight">{stat.value}</h3>
          </div>
        </div>
      ))}
    </div>
  )
}
