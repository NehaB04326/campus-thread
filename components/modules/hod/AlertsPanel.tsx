"use client"

import { Bell, Info, ShieldAlert, Calendar } from "lucide-react"

export function AlertsPanel() {
  const alerts = [
    { 
        title: "CSE Placement Gap", 
        desc: "Current placement rate is 8% below target for 2024 batch.", 
        type: "warning", 
        icon: ShieldAlert, 
        color: "text-orange-500", 
        bg: "bg-orange-500/10",
        border: "border-orange-500/20"
    },
    { 
        title: "Unverified Students", 
        desc: "12 mechanical students have pending document verification.", 
        type: "error", 
        icon: Info, 
        color: "text-red-500", 
        bg: "bg-red-500/10",
        border: "border-red-500/20"
    },
    { 
        title: "Alumni Meetup", 
        desc: "Annual Alumni Day event scheduled for April 25 at 10:00 AM.", 
        type: "info", 
        icon: Calendar, 
        color: "text-green-500", 
        bg: "bg-green-500/10",
        border: "border-green-500/20"
    },
    { 
        title: "System Update", 
        desc: "Reporting portal will be down for maintenance on Sunday.", 
        type: "neutral", 
        icon: Bell, 
        color: "text-blue-500", 
        bg: "bg-blue-500/10",
        border: "border-blue-500/20"
    },
  ]

  return (
    <div className="space-y-4 rounded-3xl border-2 border-border/40 bg-card/50 p-6 shadow-sm">
      <div className="flex items-center gap-2 mb-2">
          <div className="p-1.5 bg-primary/10 rounded-lg">
              <Bell className="size-4 text-primary" />
          </div>
          <h3 className="text-lg font-black tracking-tight">Institutional Alerts</h3>
      </div>
      
      <div className="space-y-3">
        {alerts.map((alert, idx) => (
          <div key={idx} className={`p-4 rounded-2xl border-2 ${alert.bg} ${alert.border} space-y-2 relative overflow-hidden group hover:scale-[1.02] transition-transform cursor-pointer`}>
            <div className={`absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity`}>
                <alert.icon className="size-12" />
            </div>
            <div className="flex items-center gap-2">
                <alert.icon className={`size-4 ${alert.color}`} />
                <h4 className={`text-sm font-black tracking-tight ${alert.color}`}>{alert.title}</h4>
            </div>
            <p className="text-xs font-semibold text-muted-foreground leading-relaxed">
                {alert.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}
