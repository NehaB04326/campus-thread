"use client"

import { JobFilters } from "@/components/modules/jobs/JobFilters"
import { JobCard } from "@/components/modules/jobs/JobCard"
import { useUser } from "@/hooks/use-user"
import { Button } from "@/components/ui/button"
import { Plus, Briefcase, Users, LayoutGrid, List } from "lucide-react"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { DUMMY_JOBS } from "@/lib/constants/jobs"
import { PageHeader } from "@/components/shared/PageHeader"

export default function JobBoardPage() {
  const { user } = useUser()

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-1000 max-w-7xl mx-auto">
      <PageHeader
        title="Job Board"
        description="187 opportunities from alumni and TnP Cell"
      >
        {user.role === "alumni" && (
          <Button className="font-black rounded-xl h-11 px-6 shadow-md shadow-primary/20 hover:scale-105 transition-all">
            <Plus className="size-4 mr-2" />
            Post a Referral
          </Button>
        )}
        <div className="p-1 bg-muted/50 rounded-xl border-2 border-border/40 flex items-center">
          <Button variant="ghost" size="icon" className="size-8 rounded-lg text-primary bg-background shadow-sm border border-border/20">
            <List className="size-4" />
          </Button>
          <Button variant="ghost" size="icon" className="size-8 rounded-lg text-muted-foreground opacity-50">
            <LayoutGrid className="size-4" />
          </Button>
        </div>
      </PageHeader>

        {/* TOGGLE TABS */}
        <Tabs defaultValue="all" className="w-full">
            <TabsList className="bg-muted/50 p-1 h-12 rounded-2xl border-2 border-border/40 gap-1">
                <TabsTrigger value="all" className="rounded-xl px-6 font-bold h-full data-[state=active]:bg-background data-[state=active]:text-primary data-[state=active]:shadow-sm border border-transparent data-[state=active]:border-border/20">
                    All Jobs
                </TabsTrigger>
                <TabsTrigger value="referrals" className="rounded-xl px-6 font-bold h-full data-[state=active]:bg-background data-[state=active]:text-primary data-[state=active]:shadow-sm border border-transparent data-[state=active]:border-border/20">
                    Alumni Referrals
                </TabsTrigger>
                <TabsTrigger value="drives" className="rounded-xl px-6 font-bold h-full data-[state=active]:bg-background data-[state=active]:text-primary data-[state=active]:shadow-sm border border-transparent data-[state=active]:border-border/20">
                    TnP Drives
                </TabsTrigger>
                <TabsTrigger value="internships" className="rounded-xl px-6 font-bold h-full data-[state=active]:bg-background data-[state=active]:text-primary data-[state=active]:shadow-sm border border-transparent data-[state=active]:border-border/20">
                    Internships
                </TabsTrigger>
            </TabsList>
        </Tabs>

        {/* MAIN LAYOUT */}
        <div className="flex flex-col lg:flex-row gap-8">
            {/* Filter Sidebar */}
            <JobFilters />

            {/* List area */}
            <div className="flex-1 space-y-4">
                {DUMMY_JOBS.map((job) => (
                    <JobCard 
                        key={job.id} 
                        job={job} 
                        role={user.role} 
                    />
                ))}
                
                <div className="pt-8 flex justify-center">
                    <Button variant="outline" className="font-bold border-2 rounded-xl px-12 h-11 hover:bg-primary/5 hover:text-primary transition-colors">
                        Load More Opportunities
                    </Button>
                </div>
            </div>
        </div>
      </div>
  )
}

