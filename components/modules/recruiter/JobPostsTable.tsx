"use client"

import { useState, useEffect } from "react"
import { useUser } from "@/hooks/use-user"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { 
  Plus, 
  Briefcase, 
  MapPin, 
  Award, 
  FileText, 
  ChevronRight, 
  PowerOff, 
  Power, 
  Check, 
  X, 
  Loader2 
} from "lucide-react"

export function JobPostsTable() {
  const { user } = useUser()
  const [jobs, setJobs] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [open, setOpen] = useState(false)
  const [posting, setPosting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Form states
  const [title, setTitle] = useState("")
  const [company, setCompany] = useState("")
  const [location, setLocation] = useState("")
  const [workMode, setWorkMode] = useState("On-site")
  const [packageVal, setPackageVal] = useState("")
  const [jobType, setJobType] = useState("Full-time")
  const [skills, setSkills] = useState<string[]>([])
  const [skillInput, setSkillInput] = useState("")
  const [description, setDescription] = useState("")

  // Fetch jobs
  const fetchJobs = async () => {
    try {
      const res = await fetch("/api/jobs")
      if (res.ok) {
        const data = await res.json()
        setJobs(data)
      }
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchJobs()
  }, [])

  // Filter recruiter's own posted jobs
  const myJobs = jobs.filter(j => j.postedById === user?.id)

  // Skill handles
  const addSkill = () => {
    const trimmed = skillInput.trim()
    if (trimmed && !skills.includes(trimmed)) {
      setSkills([...skills, trimmed])
      setSkillInput("")
    }
  }

  const removeSkill = (skillToRemove: string) => {
    setSkills(skills.filter(s => s !== skillToRemove))
  }

  const handleSkillKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault()
      addSkill()
    }
  }

  const handlePostJob = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim() || !company.trim() || !location.trim() || !packageVal.trim() || !description.trim()) {
      setError("Please fill out all required fields.")
      return
    }
    if (skills.length === 0) {
      setError("Please add at least one required skill.")
      return
    }

    setError(null)
    setPosting(true)

    try {
      const res = await fetch("/api/jobs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          company,
          location,
          workMode,
          package: packageVal,
          type: jobType,
          skills,
          description
        })
      })

      const data = await res.json()
      if (!res.ok) {
        throw new Error(data.error || "Failed to post job")
      }

      // Success, reload and clear form
      await fetchJobs()
      setOpen(false)
      setTitle("")
      setCompany("")
      setLocation("")
      setWorkMode("On-site")
      setPackageVal("")
      setJobType("Full-time")
      setSkills([])
      setDescription("")
    } catch (err: any) {
      setError(err.message || "Something went wrong.")
    } finally {
      setPosting(false)
    }
  }

  return (
    <div className="space-y-4 rounded-3xl border-2 border-border/40 bg-card/50 p-6 shadow-sm">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-xl font-black tracking-tight">My Job Posts</h3>
        
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button className="font-bold rounded-xl text-xs h-9 px-4 gap-1">
              <Plus className="size-4" />
              Post New Job
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-xl max-h-[90vh] overflow-y-auto rounded-3xl border border-primary/20 p-6">
            <DialogHeader>
              <DialogTitle className="text-2xl font-black italic">Post a Job <span className="text-primary not-italic">Opening.</span></DialogTitle>
              <DialogDescription>
                Post new career and internship opportunities for students. Provide specifications and required skillsets.
              </DialogDescription>
            </DialogHeader>

            {error && (
              <div className="p-4 rounded-xl bg-destructive/10 text-destructive text-xs font-bold border border-destructive/20">
                {error}
              </div>
            )}

            <form onSubmit={handlePostJob} className="space-y-4 pt-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="title" className="font-bold">Job Title</Label>
                  <div className="relative">
                    <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                    <Input id="title" placeholder="e.g. SDE Intern" className="pl-10 h-10" value={title} onChange={(e) => setTitle(e.target.value)} required />
                  </div>
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="company" className="font-bold">Company</Label>
                  <Input id="company" placeholder="e.g. Google" className="h-10" value={company} onChange={(e) => setCompany(e.target.value)} required />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="location" className="font-bold">Location</Label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                    <Input id="location" placeholder="e.g. Bangalore, India" className="pl-10 h-10" value={location} onChange={(e) => setLocation(e.target.value)} required />
                  </div>
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="workMode" className="font-bold">Work Mode</Label>
                  <Select value={workMode} onValueChange={setWorkMode}>
                    <SelectTrigger id="workMode" className="h-10">
                      <SelectValue placeholder="Work Mode" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="On-site">On-site</SelectItem>
                      <SelectItem value="Remote">Remote</SelectItem>
                      <SelectItem value="Hybrid">Hybrid</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="package" className="font-bold">Compensation Package</Label>
                  <div className="relative">
                    <Award className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                    <Input id="package" placeholder="e.g. 12 LPA" className="pl-10 h-10" value={packageVal} onChange={(e) => setPackageVal(e.target.value)} required />
                  </div>
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="jobType" className="font-bold">Job Type</Label>
                  <Select value={jobType} onValueChange={setJobType}>
                    <SelectTrigger id="jobType" className="h-10">
                      <SelectValue placeholder="Job Type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Full-time">Full-time</SelectItem>
                      <SelectItem value="Internship">Internship</SelectItem>
                      <SelectItem value="Contract">Contract</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid gap-2">
                <Label className="font-bold">Skill Requirements</Label>
                <div className="flex gap-2">
                  <Input placeholder="Type skill (e.g. React) and press Enter" value={skillInput} onChange={(e) => setSkillInput(e.target.value)} onKeyDown={handleSkillKeyDown} />
                  <Button type="button" size="icon" variant="outline" className="shrink-0" onClick={addSkill}>
                    <Plus className="size-4" />
                  </Button>
                </div>
                {skills.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {skills.map(s => (
                      <Badge key={s} variant="secondary" className="px-2 py-0.5 text-xs font-bold gap-1">
                        {s}
                        <button type="button" onClick={() => removeSkill(s)}>
                          <X className="size-3 text-muted-foreground hover:text-foreground" />
                        </button>
                      </Badge>
                    ))}
                  </div>
                )}
              </div>

              <div className="grid gap-2">
                <Label htmlFor="desc" className="font-bold">Job Description</Label>
                <div className="relative">
                  <FileText className="absolute left-3 top-3 size-4 text-muted-foreground" />
                  <Textarea id="desc" placeholder="Describe the roles, responsibilities, and eligibility..." className="pl-10 min-h-[80px] rounded-xl resize-none py-2" value={description} onChange={(e) => setDescription(e.target.value)} required />
                </div>
              </div>

              <DialogFooter className="pt-2">
                <Button type="button" variant="outline" className="font-bold rounded-xl" onClick={() => setOpen(false)} disabled={posting}>
                  Cancel
                </Button>
                <Button type="submit" className="font-bold rounded-xl gap-1.5 bg-primary hover:bg-primary/90 text-primary-foreground" disabled={posting}>
                  {posting ? <Loader2 className="size-4 animate-spin" /> : <Check className="size-4" />}
                  Submit Job
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-10">
          <Loader2 className="size-6 text-primary animate-spin mb-2" />
          <p className="text-xs font-bold text-muted-foreground">Loading job list...</p>
        </div>
      ) : myJobs.length > 0 ? (
        <div className="rounded-2xl border-2 border-border/40 overflow-hidden">
          <Table>
            <TableHeader className="bg-muted/30">
              <TableRow className="hover:bg-transparent border-b-2">
                <TableHead className="font-black text-[10px] uppercase tracking-widest h-12">Job Title</TableHead>
                <TableHead className="font-black text-[10px] uppercase tracking-widest h-12">Compensation</TableHead>
                <TableHead className="font-black text-[10px] uppercase tracking-widest h-12">Location</TableHead>
                <TableHead className="font-black text-[10px] uppercase tracking-widest h-12">Type</TableHead>
                <TableHead className="font-black text-[10px] uppercase tracking-widest h-12">Required Skills</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {myJobs.map((job) => (
                <TableRow key={job.id} className="hover:bg-primary/[0.02] border-border/40">
                  <TableCell className="font-bold text-sm">
                    <div className="flex flex-col">
                      <span className="font-black text-foreground">{job.title}</span>
                      <span className="text-xs text-muted-foreground font-semibold">{job.company}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm font-black text-primary">{job.package}</TableCell>
                  <TableCell className="text-sm font-semibold text-muted-foreground">{job.location} ({job.workMode})</TableCell>
                  <TableCell>
                    <Badge variant="outline" className="font-bold border-primary/20 text-primary rounded-lg">
                      {job.type}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-wrap gap-1 max-w-[200px]">
                      {job.skills && job.skills.map((s: string) => (
                        <Badge key={s} variant="secondary" className="text-[10px] font-bold px-1.5 py-0 rounded-md">
                          {s}
                        </Badge>
                      ))}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      ) : (
        <div className="text-center py-12 text-muted-foreground border-2 border-dashed rounded-2xl bg-card/10 space-y-1">
          <Briefcase className="size-6 mx-auto text-muted-foreground/40 mb-1" />
          <p className="font-bold text-sm">You haven't posted any jobs yet.</p>
          <p className="text-xs text-muted-foreground">Click "Post New Job" to list an opening for students.</p>
        </div>
      )}
    </div>
  )
}
