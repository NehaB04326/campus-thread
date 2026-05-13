"use client"

import { useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Plus, Award, Trash2 } from "lucide-react"
import { Card } from "@/components/ui/card"

interface SkillsSectionProps {
  skills: string[]
  certifications: any[]
  isEditMode: boolean
}

export function SkillsSection({ skills: initialSkills, certifications, isEditMode }: SkillsSectionProps) {
  const [skills, setSkills] = useState(initialSkills)
  const [newSkill, setNewSkill] = useState("")

  const addSkill = (e: React.FormEvent) => {
    e.preventDefault()
    if (newSkill && !skills.includes(newSkill)) {
      setSkills([...skills, newSkill])
      setNewSkill("")
    }
  }

  const removeSkill = (skill: string) => {
    setSkills(skills.filter(s => s !== skill))
  }

  return (
    <div className="space-y-10 animate-in fade-in duration-700">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <h3 className="text-xl font-black italic">Professional <span className="text-primary not-italic">Skills.</span></h3>
            <p className="text-sm text-muted-foreground font-medium">Keywords that define your technical expertise.</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2.5">
          {skills.map((skill) => (
            <Badge
              key={skill}
              variant="secondary"
              className="px-4 py-3 text-sm flex items-center gap-2"
            >
              {skill}
              {isEditMode && (
                <button onClick={() => removeSkill(skill)} className="hover:text-destructive transition-colors">
                  <Plus className="size-3 rotate-45" />
                </button>
              )}
            </Badge>
          ))}
          {isEditMode && (
            <form onSubmit={addSkill} className="inline-block">
              <div className="relative">
                <Input
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                  placeholder="Add skill..."
                  className="w-32 px-4 border-2 border-dashed border-primary/30 focus-visible:border-primary focus-visible:w-48 transition-all"
                />
              </div>
            </form>
          )}
        </div>
      </div>

      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <h3 className="text-xl font-black italic">Verified <span className="text-primary not-italic">Certifications.</span></h3>
            <p className="text-sm text-muted-foreground font-medium">Industry-standard credentials and badges.</p>
          </div>
          {isEditMode && (
            <Button variant="outline" size="sm" className="gap-2">
              <Plus className="size-4" />
              Add New
            </Button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {certifications.map((cert) => (
            <Card key={cert.id} className="shadow-none flex-row items-center gap-5 p-5 border border-transparent bg-white/50 dark:bg-white/5 hover:border-primary/40 transition-all">
              <div className="w-14 h-14 bg-primary/5 text-primary rounded-2xl flex items-center justify-center shrink-0 border border-primary/10 group-hover:bg-primary group-hover:text-white transition-all">
                <Award className="size-7" />
              </div>
              <div className="flex-grow space-y-1">
                <h4 className="font-black leading-tight">{cert.name}</h4>
                <div className="flex flex-col text-xs text-muted-foreground font-medium">
                  <span>{cert.org}</span>
                  <span>Issued • {cert.date}</span>
                </div>
              </div>
              <Button variant="ghost" size="icon">
                <Plus className="size-5" />
              </Button>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
