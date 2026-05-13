"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Building2, MapPin, CheckCircle2, UserPlus, MessageSquare, Briefcase } from "lucide-react"

interface AlumniProps {
  name: string
  batch: string
  role: string
  company: string
  department: string
  location: string
  skills: string[]
  isMentoring: boolean
  isOnline?: boolean
}

export function AlumniCard({
  name,
  batch,
  role,
  company,
  department,
  location,
  skills,
  isMentoring,
  isOnline = false
}: AlumniProps) {
  return (
    <Card className="flex flex-col p-5 relative overflow-hidden group shadow-none">
      {/* Top Banner highlight */}
      <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-primary/40 to-primary/10 opacity-0 group-hover:opacity-100 transition-opacity" />

      {/* Header Profile */}
      <div className="flex justify-between items-start mb-4">
        <div className="relative">
          <Avatar className="size-16 rounded-full">
            <AvatarFallback className="bg-primary/10 text-primary font-black text-xl">
              {name.charAt(0)}
            </AvatarFallback>
            <AvatarImage src={`/avatars/${name.toLowerCase().replace(' ','-')}.jpg`} alt={name} />
          </Avatar>
          {isOnline && (
            <span className="absolute -bottom-1 right-1 size-4 rounded-full border-2 border-background bg-green-500 shadow-sm" />
          )}
        </div>
        <Badge variant={isMentoring ? "default" : "secondary"} className={`font-bold text-[10px] uppercase tracking-widest`}>
          {isMentoring ? (
            <><CheckCircle2 className="size-3 mr-1" /> Mentoring</>
          ) : "Not Available"}
        </Badge>
      </div>

      {/* Info Block */}
      <div className="mb-4">
        <div className="flex items-center gap-2 mb-1">
          <h3 className="font-black text-lg tracking-tight leading-none text-foreground">{name}</h3>
          <Badge variant="outline" className="font-bold px-1.5 py-0 text-[9px] uppercase tracking-widest">
            {batch}
          </Badge>
        </div>
        
        <div className="flex items-center font-bold text-sm text-foreground bg-muted/30 w-fit px-2 py-1 rounded-md mb-3">
          <Briefcase className="size-3.5 mr-1.5 text-primary" />
          {role} <span className="text-muted-foreground mx-1">at</span> {company}
        </div>

        <div className="flex flex-wrap gap-2 text-xs font-semibold text-muted-foreground mb-3">
          <div className="flex items-center gap-1 bg-background border border-border/40 px-1.5 py-0.5 rounded-md">
            <Building2 className="size-3" />
            {department}
          </div>
          <div className="flex items-center gap-1 bg-background border border-border/40 px-1.5 py-0.5 rounded-md">
            <MapPin className="size-3" />
            {location}
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {skills.map(skill => (
            <Badge key={skill} variant="secondary" className="font-bold text-[10px] px-1.5 py-0">
              {skill}
            </Badge>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="mt-auto grid grid-cols-2 gap-2 pt-3 border-t-2 border-border/30">
        <Button variant="outline" className="font-bold">
          <UserPlus className="size-4" />
          Connect
        </Button>
        <Button variant="ghost" className="font-bold">
          <MessageSquare className="size-4" />
          Message
        </Button>
      </div>
    </Card>
  )
}
