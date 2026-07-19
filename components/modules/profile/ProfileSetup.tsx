"use client"

import { useState } from "react"
import { useQueryClient } from "@tanstack/react-query"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { 
  Building2, 
  MapPin, 
  GraduationCap, 
  User, 
  Calendar, 
  Plus, 
  Trash2,
  Briefcase,
  Loader2 
} from "lucide-react"

interface ProfileSetupProps {
  initialName: string
  role: string
  onComplete: () => void
}

export function ProfileSetup({ initialName, role, onComplete }: ProfileSetupProps) {
  const queryClient = useQueryClient()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const isAlumni = role === "alumni"
  const isTnp = role === "tnp"
  const isHod = role === "hod"
  const isRecruiter = role === "recruiter"

  // Form Fields
  const [name, setName] = useState(initialName)
  const [department, setDepartment] = useState(isHod ? "" : "Computer Science")
  const [batch, setBatch] = useState("Class of 2020")
  const [location, setLocation] = useState("")
  const [company, setCompany] = useState("")
  const [designation, setDesignation] = useState("")
  const [about, setAbout] = useState("")

  // Experience lists (alumni only)
  const [experiences, setExperiences] = useState<{ title: string; company: string; duration: string }[]>([
    { title: "", company: "", duration: "" }
  ])

  // Education lists (alumni only)
  const [educations, setEducations] = useState<{ title: string; org: string; duration: string }[]>([
    { title: "Bachelor of Technology", org: "DYP University", duration: "" }
  ])

  const handleAddExperience = () => {
    setExperiences([...experiences, { title: "", company: "", duration: "" }])
  }

  const handleRemoveExperience = (index: number) => {
    setExperiences(experiences.filter((_, i) => i !== index))
  }

  const handleExpChange = (index: number, field: string, val: string) => {
    const updated = [...experiences]
    updated[index] = { ...updated[index], [field]: val }
    setExperiences(updated)
  }

  const handleAddEducation = () => {
    setEducations([...educations, { title: "", org: "", duration: "" }])
  }

  const handleRemoveEducation = (index: number) => {
    setEducations(educations.filter((_, i) => i !== index))
  }

  const handleEduChange = (index: number, field: string, val: string) => {
    const updated = [...educations]
    updated[index] = { ...updated[index], [field]: val }
    setEducations(updated)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    // Basic Validation
    if (!name.trim()) {
      setError("Name is required.")
      setLoading(false)
      return
    }
    if (!location.trim()) {
      setError("Location is required.")
      setLoading(false)
      return
    }

    if (isAlumni && (!company.trim() || !designation.trim() || !department.trim() || !batch.trim())) {
      setError("Please fill in all required configuration fields (Graduation Branch, Passing Year, Company Name, and Designation).")
      setLoading(false)
      return
    }

    if (isTnp && (!company.trim() || !designation.trim())) {
      setError("Please fill in organization and position details.")
      setLoading(false)
      return
    }

    if (isHod && !department.trim()) {
      setError("Please specify your department.")
      setLoading(false)
      return
    }

    if (isRecruiter && !company.trim()) {
      setError("Please specify your company name.")
      setLoading(false)
      return
    }

    try {
      const res = await fetch("/api/profile/setup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          department: (isAlumni || isHod) ? department : undefined,
          batch: isAlumni ? batch : undefined,
          company: (isAlumni || isTnp || isRecruiter) ? company : undefined,
          designation: (isAlumni || isTnp) ? designation : undefined,
          location,
          about,
          education: isAlumni ? educations.filter(e => e.title && e.org) : undefined,
          experience: isAlumni ? experiences.filter(e => e.title && e.company) : undefined,
        }),
      })

      const data = await res.json()
      if (!res.ok) {
        throw new Error(data.error || "Profile setup failed")
      }

      // Successful update
      // Invalidate current query cache
      await queryClient.invalidateQueries({ queryKey: ["currentUser"] })
      onComplete()
    } catch (err: any) {
      setError(err.message || "Something went wrong. Please check inputs.")
    } finally {
      setLoading(false)
    }
  }

  // Define role specific titles and descriptions
  const getHeading = () => {
    if (isAlumni) return "Complete Your Alumni Profile."
    if (isTnp) return "Complete Your TnP Cell Profile."
    if (isHod) return "Complete Your Department HOD Profile."
    if (isRecruiter) return "Complete Your Recruiter Profile."
    return "Complete Your Profile."
  }

  return (
    <div className="max-w-2xl mx-auto py-10 px-4 animate-in fade-in duration-500">
      <Card className="shadow-2xl border border-border/60">
        <CardHeader className="text-center space-y-2 pb-6 border-b">
          <h2 className="text-3xl font-black italic tracking-tight">
            {getHeading().split("Your ")[0] || ""}Your <span className="text-primary not-italic">{getHeading().split("Your ")[1] || ""}</span>
          </h2>
          <p className="text-sm font-medium text-muted-foreground">
            Please fill in your profile details to unlock all portal dashboards.
          </p>
        </CardHeader>
        <CardContent className="p-8">
          {error && (
            <div className="p-4 rounded-xl bg-destructive/10 text-destructive text-sm font-bold border border-destructive/20 mb-6">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* 1. Identity Fields */}
            <div className="space-y-4">
              <h3 className="text-lg font-black italic border-l-4 border-primary pl-2 mb-4">Basic Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="fullname">Full Name *</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                    <Input id="fullname" value={name} onChange={(e) => setName(e.target.value)} className="pl-10" required />
                  </div>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="location">Location *</Label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                    <Input id="location" placeholder="e.g. Bangalore, India" value={location} onChange={(e) => setLocation(e.target.value)} className="pl-10" required />
                  </div>
                </div>
              </div>

              {(isAlumni || isHod) && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="department">
                      {isHod ? "Department *" : "Graduation Branch *"}
                    </Label>
                    <div className="relative">
                      <GraduationCap className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                      <Input 
                        id="department" 
                        placeholder={isHod ? "e.g. Computer Science" : "e.g. Computer Science"} 
                        value={department} 
                        onChange={(e) => setDepartment(e.target.value)} 
                        className="pl-10" 
                        required 
                      />
                    </div>
                  </div>
                  {isAlumni && (
                    <div className="grid gap-2">
                      <Label htmlFor="batch">Passing Year / Batch *</Label>
                      <div className="relative">
                        <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                        <Input id="batch" placeholder="e.g. Class of 2020" value={batch} onChange={(e) => setBatch(e.target.value)} className="pl-10" required />
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* 2. Employment Fields */}
            {(isAlumni || isTnp || isRecruiter) && (
              <div className="space-y-4">
                <h3 className="text-lg font-black italic border-l-4 border-primary pl-2 mb-4">Employment / Organization</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="company">
                      {isTnp ? "Organization / Placement Cell *" : isRecruiter ? "Company Name *" : "Company Name *"}
                    </Label>
                    <div className="relative">
                      <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                      <Input 
                        id="company" 
                        placeholder={isTnp ? "e.g. Placement Cell" : "e.g. Google"} 
                        value={company} 
                        onChange={(e) => setCompany(e.target.value)} 
                        className="pl-10" 
                        required 
                      />
                    </div>
                  </div>
                  {(isAlumni || isTnp) && (
                    <div className="grid gap-2">
                      <Label htmlFor="designation">
                        {isTnp ? "Position *" : "Designation *"}
                      </Label>
                      <div className="relative">
                        <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                        <Input 
                          id="designation" 
                          placeholder={isTnp ? "e.g. TnP Coordinator" : "e.g. Senior Software Engineer"} 
                          value={designation} 
                          onChange={(e) => setDesignation(e.target.value)} 
                          className="pl-10" 
                          required 
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Bio Field (Visible to all) */}
            <div className="space-y-2">
              <Label htmlFor="about">Bio / About Me</Label>
              <Textarea 
                id="about" 
                placeholder="Tell others about your institutional duties, placement focus, or career background..." 
                value={about} 
                onChange={(e) => setAbout(e.target.value)} 
                className="min-h-[100px] rounded-2xl" 
              />
            </div>

            {/* alumni past experiences lists */}
            {isAlumni && (
              <>
                {/* 3. Experiences Dynamic Inputs */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-black italic border-l-4 border-primary pl-2">Past Work Experience</h3>
                    <Button type="button" variant="outline" size="sm" onClick={handleAddExperience} className="font-bold border-2">
                      <Plus className="size-4 mr-1" /> Add
                    </Button>
                  </div>

                  {experiences.map((exp, i) => (
                    <div key={i} className="p-4 border rounded-2xl bg-muted/20 relative space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Job #{i + 1}</span>
                        {experiences.length > 1 && (
                          <Button type="button" variant="ghost" size="icon" onClick={() => handleRemoveExperience(i)} className="text-destructive h-8 w-8 hover:bg-destructive/10 rounded-full">
                            <Trash2 className="size-4" />
                          </Button>
                        )}
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        <Input placeholder="Job Title (e.g. SDE)" value={exp.title} onChange={(e) => handleExpChange(i, "title", e.target.value)} />
                        <Input placeholder="Company (e.g. Amazon)" value={exp.company} onChange={(e) => handleExpChange(i, "company", e.target.value)} />
                        <Input placeholder="Duration (e.g. 2020-2022)" value={exp.duration} onChange={(e) => handleExpChange(i, "duration", e.target.value)} />
                      </div>
                    </div>
                  ))}
                </div>

                {/* 4. Education History */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-black italic border-l-4 border-primary pl-2">Education History</h3>
                    <Button type="button" variant="outline" size="sm" onClick={handleAddEducation} className="font-bold border-2">
                      <Plus className="size-4 mr-1" /> Add
                    </Button>
                  </div>

                  {educations.map((edu, i) => (
                    <div key={i} className="p-4 border rounded-2xl bg-muted/20 relative space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Study #{i + 1}</span>
                        {educations.length > 1 && (
                          <Button type="button" variant="ghost" size="icon" onClick={() => handleRemoveEducation(i)} className="text-destructive h-8 w-8 hover:bg-destructive/10 rounded-full">
                            <Trash2 className="size-4" />
                          </Button>
                        )}
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        <Input placeholder="Degree (e.g. B.Tech)" value={edu.title} onChange={(e) => handleEduChange(i, "title", e.target.value)} />
                        <Input placeholder="Institution (e.g. DYP University)" value={edu.org} onChange={(e) => handleEduChange(i, "org", e.target.value)} />
                        <Input placeholder="Duration (e.g. 2016-2020)" value={edu.duration} onChange={(e) => handleEduChange(i, "duration", e.target.value)} />
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}

            <Button type="submit" className="w-full h-12 font-black text-base uppercase tracking-wider shadow-lg shadow-primary/20" disabled={loading}>
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Saving Profile...
                </>
              ) : (
                "Save & Unlock Dashboard"
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
