import { Card } from "@/components/ui/card";
import { Calendar } from "lucide-react";

interface EventItemProps {
  title: string;
  date: string;
  type?: string;
}

export function EventItem({ title, date, type }: EventItemProps) {
  return (
    <Card className="flex-row items-start gap-4 p-3 shadow-none border border-transparent hover:border-primary/20">
      <div className="size-10 rounded-lg bg-primary/5 text-primary flex items-center justify-center shrink-0">
        <Calendar className="size-5" />
      </div>
      <div className="space-y-1">
        <h6 className="text-sm font-bold leading-tight group-hover:text-primary transition-colors">{title}</h6>
        <div className="flex items-center gap-2">
            <span className="text-[10px] font-black uppercase tracking-widest text-primary/80">{type}</span>
            <span className="text-[10px] font-bold text-muted-foreground">{date}</span>
        </div>
      </div>
    </Card>
  );
}
