import { Card, CardContent } from "@/components/ui/card"
import { LucideIcon } from "lucide-react"

interface ApplicationStatCardProps {
  label: string
  count: number
  icon: LucideIcon
  color: string
}

export function ApplicationStatCard({ label, count, icon: Icon, color }: ApplicationStatCardProps) {
  return (
    <Card className={`p-0 border-l-4 ${color} shadow-none bg-white/50 dark:bg-white/5`}>
      <CardContent className="flex items-center gap-4 p-6">
        <div className="p-3 rounded-xl bg-muted/50 text-muted-foreground group-hover:bg-primary/10 group-hover:text-primary transition-all">
          <Icon className="size-6" />
        </div>
        <div className="space-y-0.5">
          <p className="text-sm font-medium text-muted-foreground">{label}</p>
          <p className="text-3xl font-black">{count}</p>
        </div>
      </CardContent>
    </Card>
  )
}
