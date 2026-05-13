import { Card, CardContent } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  description?: string;
  progress?: number; // 0-100 for circular progress
  className?: string;
}

export function StatCard({ title, value, icon: Icon, description, progress, className }: StatCardProps) {
  return (
    <Card className={cn("overflow-hidden shadow-none transition-all p-0", className)}>
      <CardContent className="p-6">
        <div className="flex items-center justify-between space-y-0 pb-2">
            <p className="text-sm font-bold text-muted-foreground uppercase tracking-wider">{title}</p>
            <div className="p-2 bg-primary/5 rounded-lg text-primary">
                <Icon className="size-5" />
            </div>
        </div>
        <div className="flex items-end justify-between mt-2">
            <div>
                <h3 className="text-3xl font-black tracking-tight">{value}</h3>
                {description && (
                    <p className="text-xs font-semibold text-muted-foreground mt-1">
                        {description}
                    </p>
                )}
            </div>
            {progress !== undefined && (
                <div className="relative size-14">
                    <svg className="size-full -rotate-90" viewBox="0 0 36 36">
                        <circle
                            cx="18"
                            cy="18"
                            r="16"
                            fill="none"
                            className="stroke-muted"
                            strokeWidth="3"
                        />
                        <circle
                            cx="18"
                            cy="18"
                            r="16"
                            fill="none"
                            className="stroke-primary"
                            strokeWidth="3"
                            strokeDasharray={`${progress}, 100`}
                            strokeLinecap="round"
                        />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center text-[10px] font-black">
                        {progress}%
                    </div>
                </div>
            )}
        </div>
      </CardContent>
    </Card>
  );
}
