import { CheckCircle2 } from "lucide-react"

interface TimelineItem {
  label: string
  date?: string
  isCompleted: boolean
  isUpcoming?: boolean
}

interface ApplicationTimelineProps {
  items: TimelineItem[]
}

export function ApplicationTimeline({ items }: ApplicationTimelineProps) {
  return (
    <div className="space-y-6 relative pl-6 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-0.5 before:bg-border">
      {items.map((item, index) => (
        <div key={index} className="relative">
          {/* Dot */}
          <div className={`absolute -left-[20px] top-1 w-3.5 h-3.5 rounded-full border-2 border-background z-10 
            ${item.isCompleted ? 'bg-primary' : 'bg-muted'} 
            ${item.isUpcoming ? 'ring-4 ring-primary/20 bg-primary' : ''}`}
          >
            {item.isUpcoming && (
              <span className="absolute inset-0 rounded-full bg-primary animate-ping opacity-75" />
            )}
          </div>
          
          <div className="flex flex-col gap-0.5">
            <div className="flex items-center gap-2">
              <span className={`text-sm font-bold ${item.isCompleted ? 'text-foreground' : 'text-muted-foreground'}`}>
                {item.label}
              </span>
              {item.isCompleted && !item.isUpcoming && (
                <CheckCircle2 className="size-3.5 text-green-500" />
              )}
            </div>
            {item.date && (
                <span className="text-[11px] font-medium text-muted-foreground">{item.date}</span>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}
