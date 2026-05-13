"use client"

import { useState, useMemo } from "react"
import { useUser } from "@/hooks/use-user"
import { PageHeader } from "@/components/shared/PageHeader"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table"
import { 
  Avatar, 
  AvatarFallback, 
  AvatarImage 
} from "@/components/ui/avatar"
import {
  GraduationCap,
  Briefcase,
  Star,
  MessageCircle,
  Calendar,
  Users,
  TrendingUp,
  Search,
  Filter,
  CheckCircle2,
  XCircle,
  Info,
  Clock,
  ArrowRight
} from "lucide-react"

// Mock Data
import { 
  MENTORS_DATA, 
  STUDENT_ACTIVE_MENTORS, 
  STUDENT_SENT_REQUESTS,
  ALUMNI_INCOMING_REQUESTS,
  ALUMNI_ACTIVE_MENTEES,
  ALUMNI_SESSION_HISTORY,
  Mentor,
  MentorshipRequest
} from "@/lib/constants/mentorship"

// Modular Components
import { MentorCard } from "@/components/modules/mentorship/MentorCard"
import { MenteeCard } from "@/components/modules/mentorship/MenteeCard"
import { RequestDialog } from "@/components/modules/mentorship/RequestDialog"
import { MentorshipStats } from "@/components/modules/mentorship/MentorshipStats"

export default function MentorshipPage() {
  const { user } = useUser()
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedMentor, setSelectedMentor] = useState<Mentor | null>(null)
  const [requestDialogOpen, setRequestDialogOpen] = useState(false)
  const [isAvailable, setIsAvailable] = useState(true)

  // -- STUDENT VIEW LOGIC --
  const filteredMentors = useMemo(() => {
    return MENTORS_DATA.filter(mentor => 
      mentor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      mentor.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      mentor.skills.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()))
    )
  }, [searchQuery])

  const handleRequest = (mentor: Mentor) => {
    setSelectedMentor(mentor)
    setRequestDialogOpen(true)
  }

  const studentStats = [
    { label: "Mentors Available", value: 240, icon: Users, color: "text-blue-500" },
    { label: "Avg response", value: "4h", icon: Clock, color: "text-green-500", description: "Response Time" }
  ]

  // -- ALUMNI VIEW LOGIC --
  const alumniImpactStats = [
    { label: "Active Mentees", value: 4, icon: Users, color: "text-blue-500" },
    { label: "Total Sessions", value: 28, icon: Calendar, color: "text-primary" },
    { label: "Avg Rating", value: 4.8, icon: Star, color: "text-yellow-500", description: "⭐" },
    { label: "Referrals Given", value: 6, icon: TrendingUp, color: "text-green-500" }
  ]

  const renderStudentView = () => (
    <div className="space-y-10 animate-in fade-in duration-1000">
      {/* Top Banner */}
      <Card className="shadow-none border-none bg-primary/5 p-10 overflow-hidden relative">
        <div className="absolute top-0 right-0 p-10 opacity-5">
            <GraduationCap className="size-48" />
        </div>
        <div className="flex flex-col md:flex-row items-center justify-between gap-10">
            <div className="space-y-4 max-w-xl">
                <h2 className="text-4xl font-black italic tracking-tight">Find your <span className="text-primary not-italic">Alumni Mentor.</span></h2>
                <p className="text-lg font-medium text-muted-foreground">Get guided by alumni who've walked your path, conquered similar challenges, and industry leaders ready to share their legacy.</p>
                <div className="flex gap-4 pt-4">
                    {studentStats.map((stat, i) => (
                        <div key={i} className="flex flex-col">
                            <span className="text-xs font-black uppercase tracking-widest text-muted-foreground">{stat.label}</span>
                            <span className="text-2xl font-black">{stat.value}{stat.description === 'Response Time' ? '' : '+'}</span>
                        </div>
                    ))}
                </div>
            </div>
            <Button size="lg" className="h-12 px-5 font-black uppercase tracking-widest text-sm grow-0 shrink-0">
                Explore Mentors
            </Button>
        </div>
      </Card>

      {/* Find a Mentor Section */}
      <div className="space-y-6">
        <div className="flex flex-col lg:flex-row items-end justify-between gap-4">
            <div className="space-y-1">
                <h3 className="text-2xl font-black italic">Find a <span className="text-primary not-italic">Mentor.</span></h3>
                <p className="text-sm font-medium text-muted-foreground">Discover and connect with experts across global industries.</p>
            </div>
            <div className="flex items-center gap-2">
                <Badge className="bg-green-500/10 text-green-600 border-none h-8 px-4 font-black uppercase text-[10px] tracking-widest cursor-pointer hover:bg-green-500/20 transition-all">
                    Open to Mentor Only
                </Badge>
            </div>
        </div>

        {/* Filters */}
        <Card className="shadow-none p-4 flex flex-col lg:flex-row gap-4">
            <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                <Input 
                    placeholder="Search by name, company, or skill..." 
                    className="pl-10 h-11"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
            </div>
            <div className="flex flex-wrap items-center gap-3">
                <Select defaultValue="All">
                    <SelectTrigger className="w-[160px] !h-11 font-bold">
                        <SelectValue placeholder="Department" />
                    </SelectTrigger>
                    <SelectContent className="font-bold">
                        <SelectItem value="All">All Departments</SelectItem>
                        <SelectItem value="CSE">CSE</SelectItem>
                        <SelectItem value="IT">IT</SelectItem>
                        <SelectItem value="Mechanical">Mechanical</SelectItem>
                    </SelectContent>
                </Select>
                <Select defaultValue="All">
                    <SelectTrigger className="w-[160px] !h-11 font-bold">
                        <SelectValue placeholder="Company Type" />
                    </SelectTrigger>
                    <SelectContent className="font-bold">
                        <SelectItem value="All">Company Type</SelectItem>
                        <SelectItem value="FAANG">FAANG</SelectItem>
                        <SelectItem value="Startup">Startup</SelectItem>
                    </SelectContent>
                </Select>
                <Select defaultValue="All">
                    <SelectTrigger className="w-[120px] !h-11 font-bold">
                        <SelectValue placeholder="Batch" />
                    </SelectTrigger>
                    <SelectContent className="font-bold">
                        <SelectItem value="All">All Years</SelectItem>
                        <SelectItem value="2024">2024</SelectItem>
                        <SelectItem value="2023">2023</SelectItem>
                    </SelectContent>
                </Select>
            </div>
        </Card>

        {/* Mentor Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredMentors.map((mentor) => (
                <MentorCard key={mentor.id} mentor={mentor} onRequest={handleRequest} />
            ))}
        </div>
      </div>

      {/* Your Active Mentors */}
      <div className="space-y-6">
          <h3 className="text-xl font-black italic">Your Active <span className="text-primary not-italic">Mentors (2)</span></h3>
          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
              {STUDENT_ACTIVE_MENTORS.map((active) => (
                <Card key={active.id} className="min-w-[300px] shadow-none p-5 flex-row items-center gap-4">
                    <Avatar className="w-12 h-12 border">
                        <AvatarImage src={active.avatar} />
                        <AvatarFallback className="font-bold">{active.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                        <h4 className="font-bold truncate leading-none">{active.name}</h4>
                        <p className="text-xs text-primary font-bold pt-1">{active.company}</p>
                    </div>
                    <Button variant="outline" size="icon" className="h-9 w-9 rounded-xl shrink-0">
                        <MessageCircle className="size-4" />
                    </Button>
                </Card>
              ))}
          </div>
      </div>

      {/* Requests Status */}
      <div className="space-y-6">
          <h3 className="text-xl font-black italic">Mentorship <span className="text-primary not-italic">Requests.</span></h3>
          <Card className="shadow-none p-0 overflow-hidden">
            <Table>
                <TableHeader>
                    <TableRow className="hover:bg-transparent bg-muted/30">
                        <TableHead className="font-bold">Mentor</TableHead>
                        <TableHead className="font-bold">Requested On</TableHead>
                        <TableHead className="font-bold">Type</TableHead>
                        <TableHead className="font-bold">Status</TableHead>
                        <TableHead className="text-right font-bold">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {STUDENT_SENT_REQUESTS.map((req) => (
                        <TableRow key={req.id}>
                            <TableCell className="font-bold">
                                <div className="flex items-center gap-2">
                                    <Avatar className="w-6 h-6">
                                        <AvatarImage src={req.avatar} />
                                        <AvatarFallback>{req.name.charAt(0)}</AvatarFallback>
                                    </Avatar>
                                    {req.name}
                                </div>
                            </TableCell>
                            <TableCell className="text-xs font-medium text-muted-foreground">{req.date}</TableCell>
                            <TableCell>
                                <Badge variant="secondary" className="text-[10px] font-bold h-6 uppercase tracking-wider">{req.type}</Badge>
                            </TableCell>
                            <TableCell>
                                <Badge className={`${
                                    req.status === 'Accepted' ? 'bg-green-500' : 
                                    req.status === 'Pending' ? 'bg-yellow-500' : 'bg-destructive'
                                } border-none font-bold text-[10px] uppercase tracking-widest h-6 px-3`}>
                                    {req.status}
                                </Badge>
                            </TableCell>
                            <TableCell className="text-right">
                                <Button variant="ghost" size="sm" className="font-bold text-xs h-8">
                                    {req.status === 'Pending' ? 'Cancel' : 'Message'}
                                </Button>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
          </Card>
      </div>

      <RequestDialog 
        mentor={selectedMentor} 
        open={requestDialogOpen} 
        onOpenChange={setRequestDialogOpen} 
        onSubmit={() => setRequestDialogOpen(false)}
      />
    </div>
  )

  const renderAlumniView = () => (
    <div className="space-y-10 animate-in fade-in duration-1000">
      {/* Top Section - Status & Impact */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1 shadow-none bg-primary/5 p-8 border-none flex flex-col justify-between space-y-8">
            <div className="space-y-4">
                <div className="flex items-center justify-between">
                    <h3 className="text-xl font-black italic uppercase tracking-tight">Mentoring <span className="text-primary not-italic">Status.</span></h3>
                    <Switch checked={isAvailable} onCheckedChange={setIsAvailable} />
                </div>
                {isAvailable ? (
                    <Badge className="font-black uppercase tracking-widest px-4 h-8">
                        Accepting Requests
                    </Badge>
                ) : (
                    <Badge variant="secondary" className="font-black uppercase tracking-widest px-4 h-8">
                        Not Available
                    </Badge>
                )}
            </div>
            <div className="space-y-1">
                <p className="text-sm font-bold text-muted-foreground">Legacy Impact</p>
                <p className="text-lg font-black italic">You've mentored <span className="text-primary not-italic">12 students</span> total.</p>
            </div>
        </Card>
        
        <div className="lg:col-span-2">
            <MentorshipStats stats={alumniImpactStats} columns={2} />
        </div>
      </div>

      {/* Incoming Requests */}
      <div className="space-y-6">
          <div className="flex items-center gap-3">
              <h3 className="text-2xl font-black italic">Mentorship <span className="text-primary not-italic">Requests.</span></h3>
              <Badge className="bg-primary/10 text-primary border-none font-black h-7 px-3">2 New</Badge>
          </div>
          <Card className="shadow-none p-0 overflow-hidden">
            <Table>
                <TableHeader>
                    <TableRow className="hover:bg-transparent bg-muted/30">
                        <TableHead className="font-bold">Student</TableHead>
                        <TableHead className="font-bold">Academic Status</TableHead>
                        <TableHead className="font-bold">Type</TableHead>
                        <TableHead className="font-bold">Message</TableHead>
                        <TableHead className="text-right font-bold">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {ALUMNI_INCOMING_REQUESTS.map((req) => (
                        <TableRow key={req.id}>
                            <TableCell>
                                <div className="flex items-center gap-3">
                                    <Avatar className="w-10 h-10 border">
                                        <AvatarImage src={req.avatar} />
                                        <AvatarFallback className="font-bold">{req.name.charAt(0)}</AvatarFallback>
                                    </Avatar>
                                    <div className="flex flex-col">
                                        <span className="font-bold text-sm leading-none">{req.name}</span>
                                        <span className="text-[10px] text-muted-foreground font-medium pt-1 uppercase tracking-widest">{req.date}</span>
                                    </div>
                                </div>
                            </TableCell>
                            <TableCell>
                                <div className="flex flex-col gap-0.5">
                                    <span className="text-xs font-bold leading-none">{req.department} • {req.year}</span>
                                    <span className="text-[10px] text-primary font-black">{req.cgpa} CGPA</span>
                                </div>
                            </TableCell>
                            <TableCell>
                                <Badge variant="secondary" className="text-[10px] font-bold h-6 uppercase tracking-wider bg-primary/10 text-primary border-none">
                                    {req.type}
                                </Badge>
                            </TableCell>
                            <TableCell className="max-w-[200px]">
                                <p className="text-xs font-medium text-muted-foreground line-clamp-1 italic">
                                    "{req.message}"
                                </p>
                            </TableCell>
                            <TableCell className="text-right">
                                <div className="flex items-center justify-end gap-2">
                                    <Button variant="outline" size="sm" className="h-9 px-4 font-black text-[10px] uppercase tracking-widest border-green-500/50 text-green-600 hover:bg-green-50">
                                        Accept
                                    </Button>
                                    <Button variant="ghost" size="sm" className="h-9 font-black text-[10px] uppercase tracking-widest text-destructive hover:bg-destructive/5 hover:text-destructive">
                                        Decline
                                    </Button>
                                </div>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
          </Card>
      </div>

      {/* Active Mentees Section */}
      <div className="space-y-6">
        <h3 className="text-2xl font-black italic">Manage <span className="text-primary not-italic">Mentees.</span></h3>
        <Tabs defaultValue="all" className="space-y-6">
            <TabsList className="bg-muted p-1 rounded-2xl h-12">
                <TabsTrigger value="all">All Mentees</TabsTrigger>
                <TabsTrigger value="attention">Needs Attention</TabsTrigger>
                <TabsTrigger value="completed">Completed</TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="space-y-4">
                {ALUMNI_ACTIVE_MENTEES.map((mentee) => (
                    <MenteeCard key={mentee.id} mentee={mentee} />
                ))}
            </TabsContent>
        </Tabs>
      </div>

      {/* Session History */}
      <div className="space-y-6">
          <h3 className="text-2xl font-black italic">Past <span className="text-primary not-italic">Sessions.</span></h3>
          <Card className="shadow-none p-0 overflow-hidden">
            <Table>
                <TableHeader>
                    <TableRow className="hover:bg-transparent bg-muted/30">
                        <TableHead className="font-bold">Mentee</TableHead>
                        <TableHead className="font-bold">Date</TableHead>
                        <TableHead className="font-bold">Type</TableHead>
                        <TableHead className="font-bold">Notes</TableHead>
                        <TableHead className="text-right font-bold">Feedback</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {ALUMNI_SESSION_HISTORY.map((sess) => (
                        <TableRow key={sess.id}>
                            <TableCell className="font-bold text-sm">{sess.menteeName}</TableCell>
                            <TableCell>
                                <div className="flex flex-col">
                                    <span className="text-xs font-bold leading-none">{sess.date}</span>
                                    <span className="text-[10px] text-muted-foreground font-medium pt-1 italic">{sess.duration}</span>
                                </div>
                            </TableCell>
                            <TableCell>
                                <Badge variant="secondary" className="text-[10px] font-bold h-6 uppercase tracking-wider">{sess.type}</Badge>
                            </TableCell>
                            <TableCell className="max-w-[300px]">
                                <p className="text-xs font-medium text-muted-foreground line-clamp-1">
                                    {sess.notes}
                                </p>
                            </TableCell>
                            <TableCell className="text-right font-black italic text-primary">
                                {sess.rating} ⭐
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
          </Card>
      </div>
    </div>
  )

  return (
    <div className="flex flex-col gap-8 pb-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <PageHeader 
                title="Mentorship Hub" 
                description="Forge meaningful professional connections and grow your legacy." 
            />
        </div>

        {user.role === "alumni" ? renderAlumniView() : renderStudentView()}
    </div>
  )
}
