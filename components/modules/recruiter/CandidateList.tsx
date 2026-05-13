"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Sparkles, ArrowRight } from "lucide-react"

const CANDIDATES = [
  { name: "Rahul Sharma", dept: "CSE", cgpa: "9.2", match: 98, skills: ["React", "Node", "TS"] },
  { name: "Sneha Kapoor", dept: "IT", cgpa: "8.8", match: 94, skills: ["Python", "AWS", "SQL"] },
  { name: "Aditya Nair", dept: "CSE", cgpa: "9.5", match: 91, skills: ["Java", "Docker", "Go"] },
  { name: "Vikram Singh", dept: "MECH", cgpa: "8.5", match: 88, skills: ["AutoCAD", "MATLAB", "IoT"] },
  { name: "Priya Patel", dept: "IT", cgpa: "9.0", match: 85, skills: ["Vue", "Next.js", "Jest"] },
]

export function CandidateList() {
  return (
    <div className="space-y-4 rounded-3xl border-2 border-border/40 bg-card/50 p-6 shadow-sm">
      <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
              <Sparkles className="size-5 text-primary" />
              <h3 className="text-xl font-black tracking-tight">AI Matching Candidates</h3>
          </div>
          <Button variant="link" className="font-bold text-primary h-auto p-0">View Pool</Button>
      </div>

      <div className="space-y-4">
        {CANDIDATES.map((c, i) => (
          <div key={i} className="flex items-center gap-4 p-4 rounded-2xl border-2 border-border/40 bg-card/40 hover:border-primary/40 hover:shadow-md transition-all group cursor-pointer">
            <Avatar className="size-12 rounded-xl border border-border/50 shadow-sm">
              <AvatarFallback className="bg-primary/10 text-primary font-black">{c.name.charAt(0)}</AvatarFallback>
            </Avatar>
            
            <div className="flex-1 space-y-1">
                <div className="flex items-center gap-2">
                    <h4 className="font-black text-sm tracking-tight">{c.name}</h4>
                    <Badge variant="outline" className="font-bold text-[9px] uppercase px-1 h-4 border-border/50 text-muted-foreground">{c.dept}</Badge>
                </div>
                <div className="flex flex-wrap gap-1">
                    {c.skills.map(s => (
                        <span key={s} className="text-[10px] font-bold text-muted-foreground bg-muted/50 px-1.5 rounded-md">{s}</span>
                    ))}
                </div>
            </div>

            <div className="flex flex-col items-end gap-1.5">
                <div className="flex items-center gap-1.5">
                    <span className="text-[10px] font-black text-muted-foreground uppercase opacity-50">Score</span>
                    <Badge className="bg-primary shadow-sm text-white border-none font-black text-xs px-2 rounded-lg">
                        {c.match}%
                    </Badge>
                </div>
                <div className="flex items-center gap-1 text-[10px] font-bold text-muted-foreground">
                    CGPA: <span className="text-foreground">{c.cgpa}</span>
                </div>
            </div>
          </div>
        ))}
      </div>
      
      <Button className="w-full mt-2 font-black rounded-xl border-t border-border/20 pt-4" variant="ghost">
          Browse All Applicants <ArrowRight className="size-4 ml-2" />
      </Button>
    </div>
  )
}
