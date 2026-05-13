"use client"

import { Clock, UserPlus, FileText, CheckCircle2 } from "lucide-react"

interface FeedItem {
  id: string
  title: string
  time: string
  type: "connection" | "referral" | "review" | "general"
}

const FEED_DATA: FeedItem[] = [
  { id: "1", title: "Ankit connected with you", time: "2h ago", type: "connection" },
  { id: "2", title: "You referred a job at Infosys", time: "Yesterday", type: "referral" },
  { id: "3", title: "Resume reviewed for Sneha", time: "3 days ago", type: "review" },
]

const TYPE_CONFIG = {
  connection: { icon: UserPlus, color: "text-blue-500", bg: "bg-blue-500/10" },
  referral: { icon: CheckCircle2, color: "text-primary", bg: "bg-primary/10" },
  review: { icon: FileText, color: "text-orange-500", bg: "bg-orange-500/10" },
  general: { icon: Clock, color: "text-gray-500", bg: "bg-gray-500/10" },
}

export function ActivityFeed() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 px-1">
        <Clock className="size-5 text-primary" />
        <h3 className="text-xl font-black tracking-tight">Recent Activity Feed</h3>
      </div>
      
      <div className="relative border-l-2 border-border/60 ml-5 space-y-8 pb-4">
        {FEED_DATA.map((item) => {
          const config = TYPE_CONFIG[item.type] || TYPE_CONFIG.general
          const Icon = config.icon

          return (
            <div key={item.id} className="relative pl-8">
              {/* Timeline marker */}
              <div className={`absolute -left-[17px] top-1 flex size-8 items-center justify-center rounded-full border-4 border-background ${config.bg} shadow-sm`}>
                <Icon className={`size-3.5 ${config.color}`} />
              </div>
              
              {/* Content */}
              <div className="flex flex-col gap-1">
                <span className="text-sm font-bold text-foreground leading-tight">
                  {item.title}
                </span>
                <span className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">
                  {item.time}
                </span>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
