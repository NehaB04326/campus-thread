"use client"

import { useState, useEffect } from "react"
import { useUser } from "@/hooks/use-user"
import { PROFILE_DATA } from "@/lib/constants/profile-data"
import { PageHeader } from "@/components/shared/PageHeader"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Edit3, CheckCircle2, X, Loader2, Plus } from "lucide-react"

// Modular Components
import { ProfileHeader } from "@/components/modules/profile/ProfileHeader"
import { ExperienceTimeline } from "@/components/modules/profile/ExperienceTimeline"
import { SkillsSection } from "@/components/modules/profile/SkillsSection"
import { ProjectCard } from "@/components/modules/profile/ProjectCard"
import { ResumeUpload } from "@/components/modules/profile/ResumeUpload"

export default function ProfilePage() {
  const { user, refetch } = useUser()
  const [isEditMode, setIsEditMode] = useState(false)
  const [isSaving, setIsSaving] = useState(false)

  // Use mock data based on role as default base fallback
  const mockBase = (PROFILE_DATA as any)[user?.role] || PROFILE_DATA.student

  // State hooks for profile details
  const [name, setName] = useState("")
  const [location, setLocation] = useState("")
  const [department, setDepartment] = useState("")
  const [branch, setBranch] = useState("")
  const [cgpa, setCgpa] = useState("")
  const [semester, setSemester] = useState("")
  const [phone, setPhone] = useState("")
  const [company, setCompany] = useState("")
  const [designation, setDesignation] = useState("")
  const [about, setAbout] = useState("")

  // Sync state with user data
  useEffect(() => {
    if (user) {
      setName(user.name || "")
      setPhone(user.phone || "")
      
      const role = user.role
      const profile = role === "student" ? user.studentProfile :
                    role === "alumni" ? user.alumniProfile :
                    role === "hod" ? user.hodProfile :
                    role === "recruiter" ? user.recruiterProfile :
                    role === "tnp" ? user.tnpProfile : null

      setAbout(profile?.about || "")
      setLocation(profile?.location || "")
      setDepartment((profile as any)?.department || "")
      setBranch((profile as any)?.branch || "")
      setCgpa((profile as any)?.cgpa || "")
      setSemester((profile as any)?.semester || "")
      setCompany((profile as any)?.company || (profile as any)?.organization || "")
      setDesignation((profile as any)?.designation || (profile as any)?.position || "")
    }
  }, [user])

  // Save changes via API
  const handleSaveChanges = async () => {
    setIsSaving(true)
    try {
      const res = await fetch("/api/profile/setup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          about,
          location,
          department,
          branch,
          cgpa,
          semester,
          company,
          designation,
        }),
      })
      if (res.ok) {
        setIsEditMode(false)
        await refetch()
      }
    } catch (err) {
      console.error("Failed to save profile changes:", err)
    } finally {
      setIsSaving(false)
    }
  }

  // Dynamic Profile Completion calculation
  const calculateCompletion = () => {
    let score = 0
    if (name) score += 15
    if (phone) score += 15
    if (about && about.trim().length > 10) score += 20
    if (location) score += 15
    if (user?.studentProfile?.skills && user.studentProfile.skills.length > 0) score += 15
    if (user?.studentProfile?.resumeName) score += 20
    return Math.min(100, score)
  }

  const completionPercentage = calculateCompletion()

  // Dynamically override values from PostgreSQL database user record
  const profileData = {
    ...mockBase,
    name: name,
    email: user?.email || "",
    role: user?.role ? user.role.toUpperCase() : "STUDENT",
    avatar: user?.avatar || mockBase.avatar,
    department: department,
    branch: branch,
    cgpa: cgpa,
    semester: semester,
    company: company,
    designation: designation,
    location: location,
    about: about,
    isMentor: (user as any)?.alumniProfile?.isMentor !== undefined ? (user as any)?.alumniProfile?.isMentor : mockBase.isMentor,
    completion: completionPercentage,
    resume: (user as any)?.studentProfile?.resumeName ? {
      name: (user as any).studentProfile.resumeName,
      date: (user as any).studentProfile.resumeDate || "Recently",
      isVerified: (user as any).studentProfile.resumeVerified
    } : null,
  }

  return (
    <div className="flex flex-col gap-8 pb-12 animate-in fade-in duration-1000">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <PageHeader
          title="My Profile"
          description="Manage your institutional presence and professional records."
        />
        <div className="flex items-center gap-3">
          {isEditMode ? (
            <>
              <Button onClick={() => setIsEditMode(false)} variant="outline" disabled={isSaving}>
                <X className="size-4 mr-2" />
                Cancel
              </Button>
              <Button onClick={handleSaveChanges} disabled={isSaving}>
                {isSaving ? (
                  <>
                    <Loader2 className="size-4 mr-2 animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="size-4 mr-2" />
                    Save Changes
                  </>
                )}
              </Button>
            </>
          ) : (
            <Button onClick={() => setIsEditMode(true)} variant="outline">
              <Edit3 className="size-4 mr-2" />
              Edit Profile
            </Button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* LEFT COLUMN - IDENTITY */}
        <ProfileHeader 
          data={profileData} 
          role={user.role} 
          isEditMode={isEditMode}
          onNameChange={setName}
          onLocationChange={setLocation}
          onDesignationChange={setDesignation}
          onCompanyChange={setCompany}
        />

        {/* CENTER/RIGHT COLUMN - CONTENT TABS */}
        <div className="lg:col-span-2">
          <Tabs defaultValue="overview" className="space-y-8">
            <div className="overflow-x-auto pb-2 scrollbar-hide">
              <TabsList className="inline-flex items-center justify-start backdrop-blur-sm">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="experience">Experience</TabsTrigger>
                <TabsTrigger value="skills">Skills</TabsTrigger>
                {(user.role === "student" || user.role === "alumni") && (
                  <TabsTrigger value="projects">Projects</TabsTrigger>
                )}
                {user.role === "student" && (
                  <TabsTrigger value="resume">Resume</TabsTrigger>
                )}
              </TabsList>
            </div>

            {/* TAB 1: OVERVIEW */}
            <TabsContent value="overview" className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 outline-none">
              <Card className="overflow-hidden shadow-none">
                <CardHeader>
                  <h3 className="text-xl font-black italic">About <span className="text-primary not-italic">Me.</span></h3>
                </CardHeader>
                <CardContent className="space-y-4">
                  {isEditMode ? (
                    <Textarea
                      value={about}
                      onChange={(e) => setAbout(e.target.value)}
                      className="min-h-[150px] rounded-3xl border-2 focus-visible:border-primary p-6 text-lg"
                    />
                  ) : (
                    <p className="text-lg leading-relaxed text-muted-foreground font-medium">
                      {about || "No profile description provided yet."}
                    </p>
                  )}
                </CardContent>
              </Card>

              {user.role === "student" && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card className="shadow-none border-2 border-primary/10 bg-primary/5 p-8 space-y-4 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-6 opacity-5">
                      <Edit3 className="size-24" />
                    </div>
                    <h4 className="text-sm font-black uppercase tracking-[0.2em] text-primary">Academic Standing</h4>
                    {isEditMode ? (
                      <div className="space-y-3 pt-2">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-muted-foreground uppercase w-20">CGPA:</span>
                          <Input value={cgpa} onChange={(e) => setCgpa(e.target.value)} className="h-8 max-w-[120px] font-bold bg-background" />
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-muted-foreground uppercase w-20">Semester:</span>
                          <Input value={semester} onChange={(e) => setSemester(e.target.value)} className="h-8 max-w-[120px] font-bold bg-background" />
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-muted-foreground uppercase w-20">Branch:</span>
                          <Input value={branch} onChange={(e) => setBranch(e.target.value)} className="h-8 font-bold bg-background" />
                        </div>
                      </div>
                    ) : (
                      <>
                        <div className="flex items-end gap-2">
                          <span className="text-5xl font-black">{profileData.cgpa}</span>
                          <span className="text-xl font-bold text-muted-foreground mb-1">CGPA</span>
                        </div>
                        <div className="flex gap-4 pt-2">
                          <div>
                            <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Semester</p>
                            <p className="font-bold">{profileData.semester}</p>
                          </div>
                          <div>
                            <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Branch</p>
                            <p className="font-bold">{profileData.branch}</p>
                          </div>
                        </div>
                      </>
                    )}
                  </Card>
                  <Card className="shadow-none border-none bg-green-500/5 p-8 flex flex-col items-center justify-center text-center space-y-4 border-2 border-green-500/20">
                    <div className="w-16 h-16 bg-green-500/10 text-green-500 rounded-2xl flex items-center justify-center">
                      <CheckCircle2 className="size-8" />
                    </div>
                    <div className="space-y-2">
                      <h4 className="text-lg font-black leading-tight">Placement Eligibility</h4>
                      <Badge className="bg-green-500 hover:bg-green-600 border-none font-black uppercase text-xs tracking-widest px-4 h-7">
                        Eligible for Placements
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground font-medium px-4">Your profile meets all institutional requirements for upcoming recruitment cycles.</p>
                  </Card>
                </div>
              )}

              {user.role === "alumni" && (
                <Card className="shadow-none bg-primary/5 p-8 flex-row items-center justify-between">
                  <div className="space-y-2">
                    <h4 className="text-xl font-black leading-none">Open to Mentor</h4>
                    <p className="text-sm text-muted-foreground font-medium">Allow students to reach out to you for career guidance and referrals.</p>
                  </div>
                  <Switch defaultChecked={profileData.isMentor} className="data-[state=checked]:bg-primary" />
                </Card>
              )}
            </TabsContent>

            {/* TAB 2: EXPERIENCE */}
            <TabsContent value="experience" className="space-y-12 animate-in fade-in duration-700 outline-none">
              <ExperienceTimeline items={profileData.experience || []} type="experience" isEditMode={isEditMode} />
              <ExperienceTimeline items={profileData.education || []} type="education" isEditMode={isEditMode} />
            </TabsContent>

            {/* TAB 3: SKILLS */}
            <TabsContent value="skills" className="outline-none">
              <SkillsSection
                skills={profileData.skills || []}
                certifications={profileData.certifications || []}
                isEditMode={isEditMode}
              />
            </TabsContent>

            {/* TAB 4: PROJECTS */}
            <TabsContent value="projects" className="space-y-8 animate-in fade-in duration-700 outline-none">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <h3 className="text-xl font-black italic">Recent <span className="text-primary not-italic">Projects.</span></h3>
                  <p className="text-sm text-muted-foreground font-medium">Showcase of your practical developments and builds.</p>
                </div>
                {isEditMode && (
                  <Button variant="outline">
                    <Plus className="size-4" />
                    Add Project
                  </Button>
                )}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {profileData.projects?.map((project: any) => (
                  <ProjectCard key={project.id} {...project} />
                ))}
                {isEditMode && (
                  <Card className="shadow-none border-2 border-dashed border-border/60 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-muted/30 transition-all">
                    <div className="w-12 h-12 bg-muted rounded-2xl flex items-center justify-center">
                      <Edit3 className="size-6 text-muted-foreground" />
                    </div>
                    <p className="text-sm font-black uppercase tracking-widest text-muted-foreground">Add New Project</p>
                  </Card>
                )}
              </div>
            </TabsContent>

            {/* TAB 5: RESUME */}
            <TabsContent value="resume" className="outline-none">
              <ResumeUpload resume={profileData.resume} isEditMode={isEditMode} onUploadSuccess={refetch} />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}
