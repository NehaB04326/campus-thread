"use client"

import { useState, useMemo } from "react"
import { useUser } from "@/hooks/use-user"
import { PageHeader } from "@/components/shared/PageHeader"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select"
import { 
  Download, 
  Search, 
  Briefcase, 
  Clock, 
  Users, 
  Trophy,
  Filter
} from "lucide-react"
import { APPLICATIONS_DATA, Application, ApplicationStatus } from "@/lib/constants/applications"

// Modular Components
import { ApplicationStatCard } from "@/components/modules/applications/ApplicationStatCard"
import { ApplicationTable } from "@/components/modules/applications/ApplicationTable"
import { ApplicationDrawer } from "@/components/modules/applications/ApplicationDrawer"
import { Card } from "@/components/ui/card"

export default function ApplicationsPage() {
  const { user } = useUser()
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("All")
  const [sortBy, setSortBy] = useState<string>("Newest")
  const [activeOnly, setActiveOnly] = useState(false)
  const [selectedApplication, setSelectedApplication] = useState<Application | null>(null)
  const [drawerOpen, setDrawerOpen] = useState(false)

  // Redirect or show restricted state for non-student roles
  if (user.role !== "student") {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-4 animate-in fade-in duration-700">
        <div className="w-20 h-20 bg-muted rounded-2xl flex items-center justify-center border-2 border-dashed">
            <Briefcase className="size-10 text-muted-foreground/40" />
        </div>
        <div className="space-y-1">
            <h2 className="text-xl font-black italic">Access Restricted.</h2>
            <p className="text-sm text-muted-foreground max-w-xs mx-auto">
                Only students can manage their job applications. Recruiters and HODs have a different portal for management.
            </p>
        </div>
        <Button onClick={() => window.location.href = '/'} variant="outline">
            Return Home
        </Button>
      </div>
    )
  }

  // Filter and Sort Logic
  const filteredApplications = useMemo(() => {
    let result = [...APPLICATIONS_DATA]

    // Search Filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      result = result.filter(app => 
        app.company.toLowerCase().includes(query) || 
        app.role.toLowerCase().includes(query)
      )
    }

    // Status Filter
    if (statusFilter !== "All") {
      result = result.filter(app => app.status === statusFilter)
    }

    // Active Only Toggle (Exclude Rejected/Offered)
    if (activeOnly) {
      result = result.filter(app => app.status !== "Rejected" && app.status !== "Offered")
    }

    // Sort Logic
    if (sortBy === "Newest") {
      // In a real app, we'd use actual dates. For now, APP001 is "newest"
      result.sort((a, b) => b.id.localeCompare(a.id))
    } else if (sortBy === "Oldest") {
      result.sort((a, b) => a.id.localeCompare(b.id))
    } else if (sortBy === "Company A-Z") {
      result.sort((a, b) => a.company.localeCompare(b.company))
    }

    return result
  }, [searchQuery, statusFilter, sortBy, activeOnly])

  const openDetails = (app: Application) => {
    setSelectedApplication(app)
    setDrawerOpen(true)
  }

  // Stats calculation
  const totalApplied = APPLICATIONS_DATA.length
  const underReview = APPLICATIONS_DATA.filter(a => a.status === "Under Review").length
  const interviewScheduled = APPLICATIONS_DATA.filter(a => a.status === "Interview Scheduled").length
  const offersReceived = APPLICATIONS_DATA.filter(a => a.status === "Offered").length

  return (
    <div className="flex flex-col gap-8 pb-12 animate-in fade-in duration-1000">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <PageHeader 
          title="My Applications" 
          description="Track all your job and internship applications in one place." 
        />
        <Button variant="outline" className="font-bold gap-2 self-start md:self-auto">
          <Download className="size-4" />
          Export Report
        </Button>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <ApplicationStatCard 
            label="Total Applied" 
            count={totalApplied} 
            icon={Briefcase} 
            color="border-l-gray-300" 
        />
        <ApplicationStatCard 
            label="Under Review" 
            count={underReview} 
            icon={Clock} 
            color="border-l-yellow-400" 
        />
        <ApplicationStatCard 
            label="Interviews Scheduled" 
            count={interviewScheduled} 
            icon={Users} 
            color="border-l-blue-500" 
        />
        <ApplicationStatCard 
            label="Offers Received" 
            count={offersReceived} 
            icon={Trophy} 
            color="border-l-green-500" 
        />
      </div>

      {/* Filter Bar */}
      <Card className="shadow-none flex flex-col lg:flex-row gap-4 justify-between items-center p-4">
        <div className="flex flex-1 items-center gap-4 w-full">
            <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                <Input 
                    placeholder="Search by company or role..." 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 h-10"
                />
            </div>
            <Badge 
                variant={activeOnly ? "default" : "outline"} 
                className="h-10 px-4 cursor-pointer font-bold select-none transition-all"
                onClick={() => setActiveOnly(!activeOnly)}
            >
                {activeOnly ? 'Active Only ✓' : 'Active Only'}
            </Badge>
        </div>
        
        <div className="flex items-center gap-3 w-full lg:w-auto">
            <div className="flex items-center gap-4">
                <Filter className="size-4 text-muted-foreground" />
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger className="w-[160px] h-10 font-bold">
                        <SelectValue placeholder="All Statuses" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="All">All Statuses</SelectItem>
                        <SelectItem value="Applied">Applied</SelectItem>
                        <SelectItem value="Under Review">Under Review</SelectItem>
                        <SelectItem value="Shortlisted">Shortlisted</SelectItem>
                        <SelectItem value="Interview Scheduled">Interview</SelectItem>
                        <SelectItem value="Offered">Offered</SelectItem>
                        <SelectItem value="Rejected">Rejected</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            
            <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-[140px] h-10 font-medium">
                    <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="Newest">Newest</SelectItem>
                    <SelectItem value="Oldest">Oldest</SelectItem>
                    <SelectItem value="Company A-Z">Company A-Z</SelectItem>
                </SelectContent>
            </Select>
        </div>
      </Card>

      {/* Main Table Section */}
      {filteredApplications.length > 0 ? (
        <ApplicationTable 
            applications={filteredApplications} 
            onViewDetails={openDetails} 
        />
      ) : (
        <div className="flex flex-col items-center justify-center p-20 border-2 border-dashed rounded-2xl space-y-4 text-center">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center opacity-50">
                <Search className="size-8 text-muted-foreground" />
            </div>
            <div className="space-y-1">
                <h3 className="font-black text-lg">No applications found.</h3>
                <p className="text-sm text-muted-foreground max-w-sm">
                    {searchQuery || statusFilter !== 'All' 
                        ? "Try adjusting your filters to see more results." 
                        : "Start applying to jobs from the Job Board to track them here."}
                </p>
            </div>
            {!searchQuery && statusFilter === 'All' && (
                <Button onClick={() => window.location.href = '/jobs'}>
                    Browse Jobs
                </Button>
            )}
        </div>
      )}

      {/* Detail Drawer */}
      <ApplicationDrawer 
        application={selectedApplication} 
        open={drawerOpen} 
        onOpenChange={setDrawerOpen} 
      />
    </div>
  )
}
