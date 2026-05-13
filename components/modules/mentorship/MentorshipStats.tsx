import { Card, CardContent } from "@/components/ui/card"
import { LucideIcon } from "lucide-react"

interface StatItem {
  label: string;
  value: string | number;
  icon: LucideIcon;
  description?: string;
  color?: string;
}

interface MentorshipStatsProps {
  stats: StatItem[];
  columns?: number;
}

export function MentorshipStats({ stats, columns = 2 }: MentorshipStatsProps) {
  const gridCols = columns === 2 ? 'grid-cols-1 sm:grid-cols-2' : 
                   columns === 4 ? 'grid-cols-2 lg:grid-cols-4' : 'grid-cols-1';

  return (
    <div className={`grid ${gridCols} gap-4`}>
      {stats.map((stat, i) => (
        <Card key={i} className="p-0 shadow-none border border-transparent bg-white/50 dark:bg-white/5 overflow-hidden">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">
                  {stat.label}
                </p>
                <div className="flex items-baseline gap-1">
                  <h3 className="text-3xl font-black italic">{stat.value}</h3>
                  {stat.description && (
                    <span className="text-xs font-bold text-muted-foreground ml-1">
                      {stat.description}
                    </span>
                  )}
                </div>
              </div>
              <div className={`p-4 rounded-2xl bg-muted/50 ${stat.color || 'text-primary'}`}>
                <stat.icon className="size-6" />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
