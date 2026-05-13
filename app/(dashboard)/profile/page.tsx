"use client"

import { useState } from "react"
import { useUser } from "@/hooks/use-user"
import { PROFILE_DATA } from "@/lib/constants/profile-data"
import { PageHeader } from "@/components/shared/PageHeader"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import { Edit3, CheckCircle2, X, Plus } from "lucide-react"

// Modular Components
import { ProfileHeader } from "@/components/modules/profile/ProfileHeader"
import { ExperienceTimeline } from "@/components/modules/profile/ExperienceTimeline"
import { SkillsSection } from "@/components/modules/profile/SkillsSection"
import { ProjectCard } from "@/components/modules/profile/ProjectCard"
import { ResumeUpload } from "@/components/modules/profile/ResumeUpload"

export default function ProfilePage() {
  const { user } = useUser()
  const [isEditMode, setIsEditMode] = useState(false)

  // Use mock data based on role
  const profileData = (PROFILE_DATA as any)[user.role] || PROFILE_DATA.student
  const [about, setAbout] = useState(profileData.about)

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
              <Button onClick={() => setIsEditMode(false)} variant="outline">
                <X className="size-4 mr-2" />
                Cancel
              </Button>
              <Button onClick={() => setIsEditMode(false)}>
                <CheckCircle2 className="size-4 mr-2" />
                Save Changes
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
        <ProfileHeader data={profileData} role={user.role} isEditMode={isEditMode} />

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
              <ResumeUpload resume={profileData.resume} isEditMode={isEditMode} />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}
