"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Building2, PencilLine } from "lucide-react"
import { useUser } from "@/hooks/use-user"

export function ProfileSnapshot() {
  const { user } = useUser()

  if (!user) return null

  // Resolve details dynamically based on role
  let designation = "Portal Member"
  let locationOrBatch = "DYP University"

  if (user.role === "student") {
    const sp = (user as any).studentProfile
    designation = `${sp?.branch || "Student"} • Sem ${sp?.semester || "6th"}`
    locationOrBatch = sp?.batch || "2022-2026"
  } else if (user.role === "alumni") {
    const ap = (user as any).alumniProfile
    designation = `${ap?.designation || "Software Engineer"} at ${ap?.company || "Google"}`
    locationOrBatch = ap?.batch || "Class of 2020"
  } else if (user.role === "tnp") {
    const tp = (user as any).tnpProfile
    designation = `${tp?.position || "Coordinator"} at ${tp?.organization || "TnP Cell"}`
    locationOrBatch = tp?.location || "Main Campus"
  } else if (user.role === "recruiter") {
    const rp = (user as any).recruiterProfile
    designation = `Recruiter at ${rp?.company || "Google"}`
    locationOrBatch = rp?.location || "Headquarters"
  } else if (user.role === "hod") {
    const hp = (user as any).hodProfile
    designation = `HOD of ${hp?.department || "Computer Science"}`
    locationOrBatch = hp?.location || "Engineering block"
  }

  return (
    <div className="rounded-3xl border-2 border-border/40 bg-card/50 p-6 shadow-sm text-center relative overflow-hidden">
      {/* Decorative top background */}
      <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-br from-primary/20 to-primary/5" />
      
      <div className="relative z-10 flex flex-col items-center pt-8">
        <Avatar className="size-24 rounded-2xl border-4 border-background shadow-lg mb-4">
          <AvatarImage src={user.avatar || "/avatars/default.jpg"} alt={user.name} />
          <AvatarFallback className="rounded-2xl bg-primary text-primary-foreground text-3xl font-black">
            {user.name.charAt(0)}
          </AvatarFallback>
        </Avatar>
        
        <h3 className="text-xl font-black tracking-tight mb-1">{user.name}</h3>
        <span className="text-xs font-bold uppercase tracking-widest text-primary mb-4">{locationOrBatch}</span>
        
        <div className="w-full flex items-center justify-center gap-2 bg-muted/50 py-2.5 px-4 rounded-xl mb-4">
            <Building2 className="size-4 text-muted-foreground mr-1" />
            <span className="text-sm font-bold text-foreground truncate">{designation}</span>
        </div>
        
        <div className="flex w-full items-center gap-3">
            <Button variant="outline" className="flex-1 rounded-xl h-10 font-bold border-2" onClick={() => window.location.href = '/profile'}>
              <PencilLine className="size-4 mr-2" />
              View Profile
            </Button>
        </div>
      </div>
    </div>
  )
}
