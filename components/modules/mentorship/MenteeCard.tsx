import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu"
import { MessageCircle, MoreHorizontal, Calendar, NotebookPen, CheckCircle, UserMinus } from "lucide-react"
import { Mentee } from "@/lib/constants/mentorship"

interface MenteeCardProps {
  mentee: Mentee;
}

export function MenteeCard({ mentee }: MenteeCardProps) {
  const isAttentionNeeded = mentee.status === "Needs Attention";

  return (
    <Card className={`shadow-none border border-transparent bg-white/50 dark:bg-white/5 hover:border-primary/40 transition-all p-5`}>
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        {/* Left: Identity */}
        <div className="flex items-center gap-4">
          <Avatar className="w-12 h-12 border">
            <AvatarImage src={mentee.avatar} />
            <AvatarFallback className="font-bold bg-primary/10 text-primary">
              {mentee.name.charAt(0)}
            </AvatarFallback>
          </Avatar>
          <div className="space-y-0.5">
            <h4 className="font-black text-sm">{mentee.name}</h4>
            <div className="flex items-center gap-2 text-xs text-muted-foreground font-medium">
              <span>{mentee.department}</span>
              <span>•</span>
              <span>{mentee.year}</span>
              <span>•</span>
              <span>{mentee.cgpa} CGPA</span>
            </div>
          </div>
        </div>

        {/* Center: Progress */}
        <div className="flex flex-1 flex-col justify-center gap-1.5 border-l border-r px-6">
            <div className="flex items-center gap-3">
                <span className={`text-xs font-bold ${isAttentionNeeded ? 'text-destructive' : 'text-muted-foreground'}`}>
                    Last interaction: {mentee.lastInteraction}
                    {isAttentionNeeded && " (Needs attention)"}
                </span>
                <Badge variant="secondary" className="h-5 px-2 text-[10px] font-bold uppercase tracking-wider bg-primary/10 text-primary border-none">
                    {mentee.currentFocus}
                </Badge>
            </div>
            <p className="text-xs text-muted-foreground font-medium line-clamp-1 italic">
                "{mentee.progressNote}"
            </p>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <Button size="sm" className="h-9 px-4 font-bold border-2 gap-2">
            <MessageCircle className="size-3.5" />
            Message
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-9 w-9 border-2 border-transparent">
                <MoreHorizontal className="size-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48 font-bold">
              <DropdownMenuItem className="gap-2 px-3 py-2 cursor-pointer">
                <Calendar className="size-4" />
                Schedule Session
              </DropdownMenuItem>
              <DropdownMenuItem className="gap-2 px-3 py-2 cursor-pointer">
                <NotebookPen className="size-4" />
                Add Note
              </DropdownMenuItem>
              <DropdownMenuItem className="gap-2 px-3 py-2 cursor-pointer text-green-600">
                <CheckCircle className="size-4" />
                Mark as Completed
              </DropdownMenuItem>
              <DropdownMenuItem className="gap-2 px-3 py-2 cursor-pointer text-destructive">
                <UserMinus className="size-4" />
                Remove Mentee
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </Card>
  )
}
