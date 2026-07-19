"use client"

import { useState, useEffect } from "react"
import { useUser } from "@/hooks/use-user"
import { PageHeader } from "@/components/shared/PageHeader"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select"
import { 
  Briefcase, 
  Plus, 
  MapPin, 
  Building2, 
  Banknote, 
  PlusCircle, 
  CheckCircle2,
  Loader2,
  ListOrdered
} from "lucide-react"

export default function ReferralPage() {
  const { user } = useUser()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  // Form states
  const [title, setTitle] = useState("")
  const [company, setCompany] = useState("")
  const [location, setLocation] = useState("")
  const [workMode, setWorkMode] = useState("Remote")
  const [pkg, setPkg] = useState("")
  const [type, setType] = useState("Full-time")
  const [skillsInput, setSkillsInput] = useState("")
  const [description, setDescription] = useState("")

  // History list
  const [referrals, setReferrals] = useState<any[]>([])
  const [fetching, setFetching] = useState(false)

  const fetchMyReferrals = async () => {
    setFetching(true)
    try {
      const res = await fetch("/api/jobs")
      if (res.ok) {
        const data = await res.json()
        // Filter jobs posted by the active logged-in user
        const myRefs = data.filter((job: any) => job.postedBy.name === user?.name)
        setReferrals(myRefs)
      }
    } catch (err) {
      console.error(err)
    } finally {
      setFetching(false)
    }
  }

  useEffect(() => {
    if (user) {
      fetchMyReferrals()
    }
  }, [user])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setSuccess(false)

    if (!title || !company || !location || !pkg) {
      setError("Please fill in all required fields.")
      setLoading(false)
      return
    }

    try {
      const res = await fetch("/api/jobs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          company,
          location,
          workMode,
          package: pkg,
          type,
          skills: skillsInput.split(",").map(s => s.trim()).filter(Boolean),
          description,
        }),
      })

      const data = await res.json()
      if (!res.ok) {
        throw new Error(data.error || "Failed to post referral")
      }

      setSuccess(true)
      setTitle("")
      setCompany("")
      setLocation("")
      setPkg("")
      setSkillsInput("")
      setDescription("")
      fetchMyReferrals()
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  if (user?.role !== "alumni") {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-4 animate-in fade-in duration-500">
        <div className="w-20 h-20 bg-muted rounded-2xl flex items-center justify-center border-2 border-dashed">
            <Briefcase className="size-10 text-muted-foreground/40" />
        </div>
        <div className="space-y-1">
            <h2 className="text-xl font-black italic">Access Restricted.</h2>
            <p className="text-sm text-muted-foreground max-w-xs mx-auto">
                Only alumni users can submit and refer new jobs to the student directory.
            </p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-1000 max-w-7xl mx-auto pb-12">
      <PageHeader 
        title="Refer a Job" 
        description="Support your fellow students and alumni by referring them to opportunities" 
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left 2 Cols: Form */}
        <div className="lg:col-span-2 space-y-8">
          <Card className="shadow-none border-2 border-border/40 bg-card/40">
            <CardHeader className="border-b pb-4">
              <h3 className="text-xl font-black italic">Submit Job <span className="text-primary not-italic">Referral.</span></h3>
              <p className="text-xs text-muted-foreground font-medium">Create a new job listing to display directly in the student job feed.</p>
            </CardHeader>
            <CardContent className="p-6">
              {error && (
                <div className="p-4 rounded-xl bg-destructive/10 text-destructive text-sm font-bold border border-destructive/20 mb-6">
                  {error}
                </div>
              )}
              {success && (
                <div className="p-4 rounded-xl bg-green-500/10 text-green-600 text-sm font-bold border border-green-500/20 mb-6 flex items-center gap-2">
                  <CheckCircle2 className="size-5" />
                  Referral job posted successfully! Students will see it in the Job Board.
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="job-title">Job Title *</Label>
                    <div className="relative">
                      <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                      <Input id="job-title" placeholder="e.g. Frontend Developer" value={title} onChange={(e) => setTitle(e.target.value)} className="pl-10" required />
                    </div>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="company">Company *</Label>
                    <div className="relative">
                      <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                      <Input id="company" placeholder="e.g. Google" value={company} onChange={(e) => setCompany(e.target.value)} className="pl-10" required />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="location">Location *</Label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                      <Input id="location" placeholder="e.g. Bangalore, India" value={location} onChange={(e) => setLocation(e.target.value)} className="pl-10" required />
                    </div>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="package">Annual CTC / Salary *</Label>
                    <div className="relative">
                      <Banknote className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                      <Input id="package" placeholder="e.g. ₹15-18 LPA" value={pkg} onChange={(e) => setPkg(e.target.value)} className="pl-10" required />
                    </div>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="workmode">Work Mode *</Label>
                    <Select value={workMode} onValueChange={setWorkMode}>
                      <SelectTrigger id="workmode" className="h-10 font-bold">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Remote">Remote</SelectItem>
                        <SelectItem value="Hybrid">Hybrid</SelectItem>
                        <SelectItem value="On-site">On-site</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="job-type">Job Type *</Label>
                    <Select value={type} onValueChange={setType}>
                      <SelectTrigger id="job-type" className="h-10 font-bold">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Full-time">Full-time</SelectItem>
                        <SelectItem value="Internship">Internship</SelectItem>
                        <SelectItem value="Contract">Contract</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="skills">Required Skills (Comma Separated)</Label>
                    <div className="relative">
                      <PlusCircle className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                      <Input id="skills" placeholder="React, TypeScript, CSS" value={skillsInput} onChange={(e) => setSkillsInput(e.target.value)} className="pl-10" />
                    </div>
                  </div>
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="description">Job Description / Eligibility Criteria</Label>
                  <Textarea 
                    id="description" 
                    placeholder="Enter details on roles, responsibilities, or eligibility..." 
                    value={description} 
                    onChange={(e) => setDescription(e.target.value)} 
                    className="min-h-[120px] rounded-2xl" 
                  />
                </div>

                <Button type="submit" className="w-full h-11 font-black uppercase tracking-wider shadow-md shadow-primary/20" disabled={loading}>
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Posting Referral...
                    </>
                  ) : (
                    "Publish Referral"
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Right Col: History */}
        <div className="lg:col-span-1 space-y-6">
          <Card className="shadow-none border-2 border-border/40 bg-card/40">
            <CardHeader className="border-b pb-4">
              <div className="flex items-center gap-2">
                <ListOrdered className="size-5 text-primary" />
                <h3 className="text-lg font-black italic">My Referrals <span className="text-primary not-italic">({referrals.length})</span></h3>
              </div>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              {fetching ? (
                <div className="flex justify-center py-10">
                  <Loader2 className="size-6 animate-spin text-primary" />
                </div>
              ) : referrals.length > 0 ? (
                <div className="space-y-4 max-h-[500px] overflow-y-auto pr-1">
                  {referrals.map((ref) => (
                    <div key={ref.id} className="p-4 border rounded-2xl bg-background shadow-sm hover:border-primary/40 transition-colors space-y-2">
                      <div className="flex justify-between items-start gap-2">
                        <h4 className="font-bold text-sm leading-tight text-foreground truncate">{ref.title}</h4>
                        <Badge variant="secondary" className="text-[9px] font-bold uppercase tracking-wider shrink-0 bg-primary/10 text-primary border-none">
                          {ref.type}
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground font-semibold flex items-center gap-1">
                        <span>{ref.company}</span>
                        <span>•</span>
                        <span>{ref.location} ({ref.workMode})</span>
                      </p>
                      <div className="flex flex-wrap gap-1 pt-1">
                        {ref.skills.slice(0, 3).map((skill: string, index: number) => (
                          <span key={index} className="text-[9px] bg-muted py-0.5 px-2 rounded-full font-bold text-muted-foreground uppercase">{skill}</span>
                        ))}
                        {ref.skills.length > 3 && (
                          <span className="text-[9px] bg-muted py-0.5 px-2 rounded-full font-bold text-muted-foreground uppercase">+{ref.skills.length - 3}</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-10 text-muted-foreground text-sm font-semibold italic">
                  You haven't submitted any referrals yet.
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
