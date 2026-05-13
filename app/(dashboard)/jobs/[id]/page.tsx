"use client"

import { useUser } from "@/hooks/use-user"
import { DUMMY_JOBS } from "@/lib/constants/jobs"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { 
    MapPin, 
    Building2, 
    Briefcase, 
    Banknote, 
    Calendar, 
    Bookmark, 
    Globe, 
    MessageSquare, 
    Sparkles,
    ChevronLeft,
    ArrowUpRight
} from "lucide-react"
import { ApplyButton } from "@/components/modules/jobs/ApplyButton"
import Link from "next/link"
import { useParams, useRouter } from "next/navigation"

export default function JobDetailPage() {
  const { id } = useParams()
  const { user } = useUser()
  const router = useRouter()
  
  const job = DUMMY_JOBS.find(j => j.id === id)

  if (!job) {
    return (
      <>
        <div className="flex flex-col items-center justify-center min-h-[400px] space-y-4">
          <h2 className="text-2xl font-bold">Job not found</h2>
          <Button onClick={() => router.push("/jobs")}>Back to Job Board</Button>
        </div>
      </>
    )
  }

  return (
    <>
      <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
        
        {/* Navigation / Header */}
        <div className="flex items-center justify-between">
            <Link 
                href="/jobs" 
                className="group flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors font-bold text-sm"
            >
                <ChevronLeft className="size-4 group-hover:-translate-x-1 transition-transform" />
                Back to Opportunities
            </Link>
            <div className="flex gap-2">
                <Button variant="outline" size="sm" className="rounded-xl border-2 font-bold">
                    <Bookmark className="size-4 mr-2" />
                    Save Job
                </Button>
                <Button variant="outline" size="sm" className="rounded-xl border-2 font-bold">
                    <Globe className="size-4 mr-2" />
                    Company Website
                </Button>
            </div>
        </div>

        {/* Hero Section */}
        <div className="rounded-3xl border-2 border-border/40 bg-white/60 dark:bg-black/20 p-8 shadow-sm space-y-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-5">
                <Briefcase className="size-32 rotate-12" />
            </div>

            <div className="flex flex-col md:flex-row items-start gap-6 relative z-10">
                <div className="size-20 rounded-2xl bg-muted/50 border-2 border-border/40 flex items-center justify-center font-black text-3xl text-muted-foreground shrink-0 shadow-sm">
                    {job.company.charAt(0)}
                </div>
                <div className="space-y-3 flex-1">
                    <div className="flex items-center gap-3 flex-wrap">
                        <h1 className="text-4xl font-black tracking-tight">{job.title}</h1>
                        {user.role === "student" && (
                            <Badge className="bg-green-500/10 text-green-600 border-green-500/20 font-black text-xs uppercase tracking-widest px-3 py-1 rounded-full">
                                <Sparkles className="size-3 mr-1.5" />
                                {job.matchScore}% Perfect Match
                            </Badge>
                        )}
                    </div>
                    <div className="flex items-center gap-6 text-muted-foreground font-bold flex-wrap">
                        <span className="flex items-center gap-2 text-foreground underline underline-offset-4 decoration-primary/30">
                            <Building2 className="size-5 text-primary" />
                            {job.company}
                        </span>
                        <span className="flex items-center gap-2">
                            <MapPin className="size-5" />
                            {job.location} • {job.workMode}
                        </span>
                        <span className="flex items-center gap-2">
                            <Calendar className="size-5" />
                            Posted {job.postedAt}
                        </span>
                    </div>
                </div>
                <div className="w-full md:w-auto pt-4 md:pt-0">
                    <ApplyButton initialStatus={job.isApplied ? "applied" : "apply"} />
                </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-6 border-t-2 border-border/20">
                 <Badge className="bg-primary/5 text-primary border-none font-bold rounded-xl px-5 py-2 h-auto text-base">
                    <Banknote className="size-5 mr-2" />
                    {job.package}
                 </Badge>
                 <Badge variant="secondary" className="bg-muted text-muted-foreground border-none font-bold rounded-xl px-5 py-2 h-auto text-base">
                    <Briefcase className="size-5 mr-2" />
                    {job.type}
                 </Badge>
            </div>
        </div>

        {/* Content Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Left Column (Main Details) */}
            <div className="lg:col-span-2 space-y-8">
                <section className="rounded-3xl border-2 border-border/40 bg-white/60 dark:bg-black/20 p-8 shadow-sm space-y-6">
                    <h3 className="text-2xl font-black tracking-tight flex items-center gap-3">
                        <div className="size-2 rounded-full bg-primary" />
                        Role Description
                    </h3>
                    <div className="text-muted-foreground font-medium leading-relaxed space-y-6">
                        <p className="text-lg">
                            We are looking for a highly motivated and skilled <strong>{job.title}</strong> to join our growing team at {job.company}. 
                            As a key member of the engineering team, you will be responsible for designing and implementing 
                            scalable web applications using modern technologies.
                        </p>
                        <p>
                            Our ideal candidate has a strong foundation in {job.skills.join(", ")} and is passionate about 
                            solving complex problems and building innovative products. You will collaborate closely with product 
                            managers, designers, and other engineers to deliver high-quality solutions.
                        </p>
                    </div>

                    <div className="space-y-4 pt-4">
                        <h4 className="text-xl font-black tracking-tight">Key Responsibilities</h4>
                        <ul className="grid gap-3 text-muted-foreground font-medium list-none pl-0">
                            {[
                                "Develop and maintain high-quality code and infrastructure",
                                "Participate in architectural discussions and code reviews",
                                "Collaborate with cross-functional teams to define and ship features",
                                "Optimize application performance and scalability",
                                "Troubleshoot and resolve technical issues"
                            ].map((item, i) => (
                                <li key={i} className="flex items-start gap-3">
                                    <ArrowUpRight className="size-5 text-primary shrink-0 mt-0.5" />
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                <section className="rounded-3xl border-2 border-border/40 bg-white/60 dark:bg-black/20 p-8 shadow-sm space-y-6">
                    <h3 className="text-2xl font-black tracking-tight flex items-center gap-3">
                        <div className="size-2 rounded-full bg-primary" />
                        Qualifications & Skills
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-4">
                            <h4 className="text-sm font-black uppercase tracking-widest text-muted-foreground">Technical Stack</h4>
                            <div className="flex flex-wrap gap-2">
                                {job.skills.map(skill => (
                                    <Badge key={skill} variant="secondary" className="bg-primary/5 text-primary border-none font-bold rounded-lg px-3 py-1.5">
                                        {skill}
                                    </Badge>
                                ))}
                            </div>
                        </div>
                        <div className="space-y-4">
                            <h4 className="text-sm font-black uppercase tracking-widest text-muted-foreground">Requirements</h4>
                            <ul className="grid gap-2 text-muted-foreground font-bold text-sm list-disc pl-5">
                                <li>Batch 2021-23 preferred</li>
                                <li>B.Tech/M.Tech in CSE/IT</li>
                                <li>Cloud Platform Experience</li>
                            </ul>
                        </div>
                    </div>
                </section>
            </div>

            {/* Right Column (Sidebar Info) */}
            <div className="space-y-8">
                {/* Referrer Card */}
                {job.postedBy.role === "Alumni" && (
                    <section className="rounded-3xl border-2 border-primary/20 bg-primary/[0.02] p-6 shadow-sm space-y-6 relative overflow-hidden">
                        <div className="absolute -top-6 -right-6 opacity-10">
                            <Sparkles className="size-24 text-primary" />
                        </div>
                        
                        <div className="space-y-4 relative z-10">
                            <div className="flex items-center justify-between">
                                <Badge className="bg-primary text-white border-none font-bold rounded-lg text-[10px] uppercase tracking-widest px-2 py-0.5">
                                    Alumni Referral
                                </Badge>
                                <span className="text-[10px] font-black uppercase tracking-widest text-primary/60">
                                    Batch {job.postedBy.batch}
                                </span>
                            </div>
                            
                            <div className="flex items-center gap-4">
                                <Avatar className="size-14 rounded-2xl border-2 border-background shadow-lg">
                                    <AvatarFallback className="bg-primary/20 text-primary font-black text-lg">
                                        {job.postedBy.name.charAt(0)}
                                    </AvatarFallback>
                                </Avatar>
                                <div className="flex-1">
                                    <h4 className="font-black text-lg text-foreground leading-tight">{job.postedBy.name}</h4>
                                    <p className="text-xs font-bold text-muted-foreground opacity-80">Software Engineer at Microsoft</p>
                                </div>
                            </div>
                            
                            <p className="text-sm font-medium text-muted-foreground leading-relaxed italic">
                                &quot;I&apos;ve worked closely with this team. They have a great culture and are looking for someone who loves to solve high-scale problems.&quot;
                            </p>
                            
                            <Button className="w-full font-bold rounded-xl h-11 bg-primary text-white hover:bg-primary/90">
                                <MessageSquare className="size-4 mr-2" />
                                Ask about the Role
                            </Button>
                        </div>
                    </section>
                )}

                {/* About Company */}
                <section className="rounded-3xl border-2 border-border/40 bg-white/60 dark:bg-black/20 p-6 shadow-sm space-y-4">
                    <h3 className="text-lg font-black tracking-tight">About {job.company}</h3>
                    <p className="text-sm font-medium text-muted-foreground leading-relaxed">
                        {job.company} is a global leader in technology, pushing the boundaries of what&apos;s possible in the digital age. 
                        They prioritize innovation, inclusion, and professional growth for all employees.
                    </p>
                    <div className="pt-2">
                        <Button variant="link" className="p-0 font-bold text-primary text-sm h-auto">
                            Read more about culture
                            <ArrowUpRight className="size-3.5 ml-1" />
                        </Button>
                    </div>
                </section>

                {/* Similar Opportunities Link */}
                <div className="rounded-2xl bg-muted/30 p-4 border border-border/50 text-center">
                    <p className="text-xs font-bold text-muted-foreground mb-3">Not quite what you're looking for?</p>
                    <Button variant="outline" className="w-full font-black border-2 rounded-xl text-xs h-9" asChild>
                        <Link href="/dashboard/jobs">Browse Similar Jobs</Link>
                    </Button>
                </div>
            </div>
        </div>

      </div>
    </>
  )
}
