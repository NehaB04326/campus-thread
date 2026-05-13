import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Users } from "lucide-react";

interface AlumniCardProps {
  name: string;
  batch: string;
  role: string;
  company: string;
  avatarUrl?: string;
}

export function AlumniCard({ name, batch, role, company, avatarUrl }: AlumniCardProps) {
  return (
    <Card className="shadow-none p-4 border border-transparent hover:border-primary/30">
      <div className="flex items-center gap-3 justify-between">
        <div className="flex items-center gap-3">
            <Avatar className="size-10 rounded-full">
                <AvatarImage src={avatarUrl} alt={name} />
                <AvatarFallback className="rounded-full bg-primary/5 text-primary font-bold">
                    {name.charAt(0)}
                </AvatarFallback>
            </Avatar>
            <div className="space-y-0.5">
                <h5 className="text-sm font-bold leading-none">{name}</h5>
                <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Batch {batch}</p>
            </div>
        </div>
        <Button variant="outline" size="sm" className="h-8 text-[10px] font-black uppercase tracking-widest">
            Connect
        </Button>
      </div>
      
      <div className="pt-3 border-t border-border/40">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
            <span className="text-foreground">{role}</span>
            <span>at</span>
            <span className="text-primary font-black uppercase tracking-tighter">{company}</span>
        </div>
      </div>
    </Card>
  );
}
