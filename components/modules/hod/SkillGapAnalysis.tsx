"use client"

import { BarChart3 } from "lucide-react"

const SKILLS_DATA = [
  { name: "Machine Learning", demand: 78, proficiency: 34 },
  { name: "Cloud Architecture", demand: 85, proficiency: 42 },
  { name: "Fullstack Dev", demand: 92, proficiency: 68 },
  { name: "Data Engineering", demand: 74, proficiency: 28 },
  { name: "Cybersecurity", demand: 65, proficiency: 31 },
]

export function SkillGapAnalysis() {
  return (
    <div className="space-y-6 rounded-3xl border-2 border-border/40 bg-card/50 p-6 shadow-sm">
      <div className="flex items-center gap-2 px-1">
        <BarChart3 className="size-5 text-primary" />
        <h3 className="text-xl font-black tracking-tight">Skill Gap Analysis</h3>
      </div>
      
      <div className="space-y-6">
        {SKILLS_DATA.map((skill) => {
          const gap = skill.demand - skill.proficiency;
          return (
            <div key={skill.name} className="space-y-2">
              <div className="flex items-center justify-between text-xs font-black uppercase tracking-widest text-muted-foreground px-1">
                <span>{skill.name}</span>
                <span className={gap > 40 ? "text-red-500" : "text-primary"}>Gap: {gap}%</span>
              </div>
              <div className="relative h-4 rounded-full bg-muted/50 overflow-hidden border border-border/20">
                {/* Demand Bar (Light/Ghost) */}
                <div 
                  className="absolute inset-y-0 left-0 bg-primary/20 rounded-full transition-all duration-1000"
                  style={{ width: `${skill.demand}%` }}
                />
                {/* Proficiency Bar (Solid) */}
                <div 
                  className="absolute inset-y-0 left-0 bg-primary rounded-full shadow-sm transition-all duration-1000 flex items-center justify-end pr-2 overflow-hidden"
                  style={{ width: `${skill.proficiency}%` }}
                >
                    {skill.proficiency > 15 && (
                        <span className="text-[8px] font-black text-white">{skill.proficiency}%</span>
                    )}
                </div>
              </div>
              <div className="flex justify-between items-center px-1">
                 <div className="flex items-center gap-4">
                     <div className="flex items-center gap-1.5">
                        <div className="size-1.5 rounded-full bg-primary" />
                        <span className="text-[9px] font-bold text-muted-foreground uppercase">Proficiency</span>
                     </div>
                     <div className="flex items-center gap-1.5">
                        <div className="size-1.5 rounded-full bg-primary/20 border border-primary/40" />
                        <span className="text-[9px] font-bold text-muted-foreground uppercase">Market Demand</span>
                     </div>
                 </div>
                 <span className="text-[9px] font-black uppercase text-muted-foreground">{skill.demand}% Target</span>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
