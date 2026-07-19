"use client"

import { X, Mail, Phone, MapPin, GraduationCap, Award, FileText, CheckCircle2, ShieldAlert } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

interface ResumePreviewModalProps {
  student: any
  isOpen: boolean
  onClose: () => void
}

export function ResumePreviewModal({ student, isOpen, onClose }: ResumePreviewModalProps) {
  if (!isOpen || !student) return null

  // Safely retrieve profiles
  const profile = student.studentProfile || {}
  const name = student.name || "Student Name"
  const email = student.email || "student@email.com"
  const phone = student.phone || "Not provided"
  const rollNumber = student.rollNumber || "Not provided"
  const department = profile.department || "Engineering & Technology"
  const branch = profile.branch || "Not specified"
  const semester = profile.semester || "Not specified"
  const batch = profile.batch || "2026"
  const cgpa = profile.cgpa || "N/A"
  const location = profile.location || "Not specified"
  const about = profile.about || "No profile bio summary provided."
  const skills = profile.skills || []
  const resumeName = profile.resumeName || "Resume.pdf"
  const isVerified = profile.resumeVerified

  // Mock experience & education fallbacks if they are null/empty
  const experience = profile.experience || []
  const education = profile.education || []

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="relative w-full max-w-4xl max-h-[90vh] flex flex-col bg-card border-2 border-border/80 rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
        
        {/* Modal Header */}
        <header className="flex items-center justify-between px-6 py-4 border-b-2 border-border/40 bg-muted/20 shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/10 text-primary rounded-xl">
              <FileText className="size-5" />
            </div>
            <div>
              <h3 className="text-base font-black tracking-tight">{resumeName}</h3>
              <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest pt-0.5 flex items-center gap-1.5">
                {isVerified ? (
                  <span className="text-green-600 flex items-center gap-1 font-black"><CheckCircle2 className="size-3" /> VERIFIED BY TNP</span>
                ) : (
                  <span className="text-orange-600 flex items-center gap-1 font-black"><ShieldAlert className="size-3" /> PENDING VERIFICATION</span>
                )}
              </p>
            </div>
          </div>
          <Button variant="ghost" size="icon" className="size-9 rounded-xl" onClick={onClose}>
            <X className="size-5" />
          </Button>
        </header>

        {/* Modal Content - Scrollable A4-style Resume */}
        <div className="flex-1 overflow-y-auto p-6 md:p-8 bg-muted/10 space-y-8">
          <div className="max-w-3xl mx-auto bg-background border border-border/60 rounded-2xl shadow-sm overflow-hidden p-6 md:p-10 space-y-8">
            
            {/* 1. Header Contact */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-6 border-b border-border/60">
              <div>
                <h1 className="text-3xl font-black tracking-tight text-foreground leading-none">{name}</h1>
                <p className="text-sm font-bold text-primary mt-2 uppercase tracking-wider">{branch} • Semester {semester}</p>
                <p className="text-xs font-semibold text-muted-foreground mt-1">Roll No: {rollNumber} • Batch of {batch}</p>
              </div>
              <div className="space-y-1.5 text-xs font-semibold text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Mail className="size-3.5 text-muted-foreground" />
                  <span>{email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="size-3.5 text-muted-foreground" />
                  <span>{phone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="size-3.5 text-muted-foreground" />
                  <span>{location}</span>
                </div>
              </div>
            </div>

            {/* 2. Professional Summary */}
            <div className="space-y-2">
              <h2 className="text-sm font-black uppercase tracking-[0.2em] text-primary">Professional Summary</h2>
              <p className="text-sm text-foreground/80 leading-relaxed font-medium">
                {about}
              </p>
            </div>

            {/* 3. Education / CGPA */}
            <div className="space-y-4">
              <h2 className="text-sm font-black uppercase tracking-[0.2em] text-primary">Academic Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl border border-border bg-muted/10 flex items-start gap-3">
                  <GraduationCap className="size-5 text-muted-foreground shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-bold text-sm">{department}</h3>
                    <p className="text-xs font-medium text-muted-foreground mt-0.5">{branch}</p>
                    <p className="text-[10px] font-bold text-muted-foreground uppercase mt-1">Class of {batch}</p>
                  </div>
                </div>
                <div className="p-4 rounded-xl border border-border bg-muted/10 flex items-start gap-3">
                  <Award className="size-5 text-muted-foreground shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-bold text-sm">CGPA Standings</h3>
                    <p className="text-2xl font-black text-primary mt-1">{cgpa} <span className="text-xs font-bold text-muted-foreground">/ 10.0</span></p>
                  </div>
                </div>
              </div>
            </div>

            {/* 4. Core Skills */}
            <div className="space-y-3">
              <h2 className="text-sm font-black uppercase tracking-[0.2em] text-primary">Key Technical Skills</h2>
              {skills.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill: string) => (
                    <Badge key={skill} variant="secondary" className="px-3 py-1 font-bold text-xs">
                      {skill}
                    </Badge>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-muted-foreground italic">No technical skills listed.</p>
              )}
            </div>

            {/* 5. Experience / Projects Section */}
            {experience.length > 0 && (
              <div className="space-y-4">
                <h2 className="text-sm font-black uppercase tracking-[0.2em] text-primary">Projects & Experience</h2>
                <div className="space-y-4">
                  {experience.map((exp: any, index: number) => (
                    <div key={index} className="space-y-1 relative pl-4 border-l-2 border-border">
                      <h4 className="text-sm font-bold text-foreground">{exp.role || exp.title}</h4>
                      <p className="text-xs font-bold text-muted-foreground">{exp.company || exp.organization}</p>
                      <p className="text-[10px] font-semibold text-muted-foreground/80 italic">{exp.duration || exp.period}</p>
                      <p className="text-xs font-medium text-muted-foreground/90 mt-1">{exp.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>
        </div>

        {/* Modal Footer */}
        <footer className="flex justify-end gap-3 px-6 py-4 border-t-2 border-border/40 bg-muted/20 shrink-0">
          <Button variant="outline" className="font-bold rounded-xl px-5" onClick={onClose}>
            Close Preview
          </Button>
          <Button className="font-bold rounded-xl px-5" onClick={() => window.print()}>
            Print / Save PDF
          </Button>
        </footer>

      </div>
    </div>
  )
}
