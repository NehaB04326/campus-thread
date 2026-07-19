import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Building2, MapPin, GraduationCap } from "lucide-react"
import { Mentor } from "@/lib/constants/mentorship"

interface MentorCardProps {
  mentor: Mentor;
  onRequest: (mentor: Mentor) => void;
  onBookSession?: (mentor: Mentor) => void;
}

export function MentorCard({ mentor, onRequest, onBookSession }: MentorCardProps) {
  return (
    <Card className="p-0 shadow-none border border-transparent bg-white/50 dark:bg-white/5 hover:border-primary/40 transition-all group">
      <CardContent className="p-6 space-y-4">
        <div className="flex items-start justify-between">
          <div className="relative">
            <Avatar className="w-16 h-16 border-2 border-background shadow-sm group-hover:scale-105 transition-transform">
              <AvatarImage src={mentor.avatar} />
              <AvatarFallback className="text-xl font-bold bg-primary/10 text-primary">
                {mentor.name.charAt(0)}
              </AvatarFallback>
            </Avatar>
            {mentor.status === "Available" && (
                <div className="absolute bottom-0 right-0 w-4 h-4 rounded-full bg-green-500 border-2 border-background shadow-sm" />
            )}
          </div>
          <Badge variant="secondary" className="bg-muted text-muted-foreground font-bold text-[10px] uppercase tracking-wider">
            Batch '{mentor.batch.slice(-2)}
          </Badge>
        </div>

        <div className="space-y-1">
          <h4 className="text-lg font-black leading-tight group-hover:text-primary transition-colors">
            {mentor.name}
          </h4>
          <div className="flex items-center gap-1.5 text-xs text-primary/80 font-bold">
            <Building2 className="size-3.5" />
            {mentor.designation} @ {mentor.company}
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
            <Badge variant="secondary" className="text-[10px] font-medium grow-0 h-6 px-2 bg-muted/50 border-none">
                <GraduationCap className="size-3 mr-1" />
                {mentor.department}
            </Badge>
            <Badge variant="secondary" className="text-[10px] font-medium grow-0 h-6 px-2 bg-muted/50 border-none">
                <MapPin className="size-3 mr-1" />
                {mentor.location}
            </Badge>
        </div>

        <div className="flex flex-wrap gap-1.5 pt-1">
          {mentor.skills.map((skill) => (
            <Badge key={skill} variant="outline" className="text-[10px] h-5 px-1.5 border-primary/20 text-primary/70">
              {skill}
            </Badge>
          ))}
        </div>

        <div className="pt-1">
            <Badge className={`${mentor.status === 'Available' ? 'bg-green-500 hover:bg-green-600' : 'bg-gray-400 hover:bg-gray-400'} border-none text-[9px] font-black uppercase tracking-widest h-5 px-2`}>
                {mentor.status}
            </Badge>
        </div>

        <p className="text-xs text-muted-foreground font-medium line-clamp-2 leading-relaxed">
          {mentor.bio}
        </p>
      </CardContent>
      <CardFooter className="p-0 border-t flex divide-x !pt-0">
        <Button 
            variant="ghost" 
            className="flex-1 h-12 rounded-none font-bold text-xs"
            onClick={() => onRequest(mentor)}
            disabled={mentor.status !== 'Available'}
        >
          General Request
        </Button>
        <Button 
            variant="ghost" 
            className="flex-1 h-12 rounded-none font-bold text-xs text-primary hover:bg-primary/5"
            onClick={() => onBookSession?.(mentor)}
            disabled={mentor.status !== 'Available'}
        >
          Book Slot
        </Button>
      </CardFooter>
    </Card>
  )
}
