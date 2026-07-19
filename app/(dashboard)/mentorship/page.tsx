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
  ArrowRight,
  Plus,
  Trash2,
  CalendarDays,
  Video,
  AlertCircle
} from "lucide-react"

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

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
  const queryClient = useQueryClient()
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedMentor, setSelectedMentor] = useState<Mentor | null>(null)
  const [requestDialogOpen, setRequestDialogOpen] = useState(false)
  const [isAvailable, setIsAvailable] = useState(true)

  // Alumni availability slot inputs
  const [slotDate, setSlotDate] = useState("")
  const [slotTime, setSlotTime] = useState("")
  const [slotDuration, setSlotDuration] = useState("30")
  const [slotNotes, setSlotNotes] = useState("")
  const [alumniSlotError, setAlumniSlotError] = useState<string | null>(null)

  // Student booking slot states
  const [bookingMentor, setBookingMentor] = useState<Mentor | null>(null)
  const [selectedSlotId, setSelectedSlotId] = useState<string | null>(null)
  const [studentBookingNotes, setStudentBookingNotes] = useState("")
  const [bookingError, setBookingError] = useState<string | null>(null)

  // 1. Fetch current user slots (alumni created, or student booked)
  const { data: slots = [], refetch: refetchSlots } = useQuery<any[]>({
    queryKey: ["mentorshipSlots"],
    queryFn: async () => {
      const res = await fetch("/api/mentorship/slots")
      if (!res.ok) throw new Error("Failed to load slots")
      return res.json()
    }
  })

  // 2. Fetch specific mentor slots when booking (to check for live DB slots)
  const { data: activeMentorSlots = [], refetch: refetchActiveMentorSlots } = useQuery<any[]>({
    queryKey: ["mentorSlots", bookingMentor?.id],
    queryFn: async () => {
      if (!bookingMentor) return []
      const res = await fetch(`/api/mentorship/slots?mentorId=${bookingMentor.id}`)
      if (!res.ok) return []
      return res.json()
    },
    enabled: !!bookingMentor
  })

  // Generate 3 mock available slots if the mentor does not have active slots in PostgreSQL (e.g. for mock cards)
  const availableSlotsList = useMemo(() => {
    if (activeMentorSlots && activeMentorSlots.length > 0) {
      return activeMentorSlots
    }
    if (!bookingMentor) return []

    // Calibrate 3 default future slots
    const tomorrow = new Date()
    tomorrow.setDate(tomorrow.getDate() + 1)

    const morningSlot = new Date(tomorrow)
    morningSlot.setHours(10, 0, 0, 0)

    const afternoonSlot = new Date(tomorrow)
    afternoonSlot.setHours(14, 30, 0, 0)

    const dayAfter = new Date(tomorrow)
    dayAfter.setDate(dayAfter.getDate() + 1)
    const eveningSlot = new Date(dayAfter)
    eveningSlot.setHours(16, 0, 0, 0)

    return [
      {
        id: `mock-${bookingMentor.id}-${morningSlot.getTime()}`,
        dateTime: morningSlot.toISOString(),
        duration: 30,
        status: "Available",
        notes: "Mock Interview Slot (Technical Focus)"
      },
      {
        id: `mock-${bookingMentor.id}-${afternoonSlot.getTime()}`,
        dateTime: afternoonSlot.toISOString(),
        duration: 30,
        status: "Available",
        notes: "Mock Interview Slot (System Design Focus)"
      },
      {
        id: `mock-${bookingMentor.id}-${eveningSlot.getTime()}`,
        dateTime: eveningSlot.toISOString(),
        duration: 30,
        status: "Available",
        notes: "Mock Interview Slot (Behavioral Focus)"
      }
    ]
  }, [activeMentorSlots, bookingMentor])

  // --- MUTATIONS ---
  // Create slot (Alumni)
  const createSlotMutation = useMutation({
    mutationFn: async (payload: { dateTime: string; duration: number; notes: string }) => {
      const res = await fetch("/api/mentorship/slots", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      })
      if (!res.ok) {
        const err = await res.json()
        throw new Error(err.error || "Failed to create slot")
      }
      return res.json()
    },
    onSuccess: () => {
      refetchSlots()
      setSlotDate("")
      setSlotTime("")
      setSlotNotes("")
      setAlumniSlotError(null)
    },
    onError: (err: any) => {
      setAlumniSlotError(err.message)
    }
  })

  // Delete slot (Alumni or Student cancel)
  const cancelSlotMutation = useMutation({
    mutationFn: async (slotId: string) => {
      const res = await fetch(`/api/mentorship/slots?slotId=${slotId}`, {
        method: "DELETE"
      })
      if (!res.ok) throw new Error("Failed to cancel/delete session slot")
      return res.json()
    },
    onSuccess: () => {
      refetchSlots()
    }
  })

  // Book slot (Student)
  const bookSlotMutation = useMutation({
    mutationFn: async (payload: { slotId: string; notes: string }) => {
      const res = await fetch("/api/mentorship/slots", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      })
      if (!res.ok) {
        const err = await res.json()
        throw new Error(err.error || "Failed to book slot")
      }
      return res.json()
    },
    onSuccess: () => {
      refetchSlots()
      setBookingMentor(null)
      setSelectedSlotId(null)
      setStudentBookingNotes("")
      setBookingError(null)
    },
    onError: (err: any) => {
      setBookingError(err.message)
    }
  })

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

  const handleBookSession = (mentor: Mentor) => {
    setBookingMentor(mentor)
    setSelectedSlotId(null)
    setBookingError(null)
  }

  const handleCreateSlotSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setAlumniSlotError(null)
    if (!slotDate || !slotTime) {
      setAlumniSlotError("Please specify both date and start time.")
      return
    }

    const dateTimeStr = `${slotDate}T${slotTime}`
    createSlotMutation.mutate({
      dateTime: dateTimeStr,
      duration: parseInt(slotDuration),
      notes: slotNotes
    })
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

  const formatDateTime = (dateStr: string) => {
    const d = new Date(dateStr)
    return d.toLocaleString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit"
    })
  }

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

      {/* Your Upcoming booked slots / sessions */}
      <div className="space-y-6">
        <h3 className="text-xl font-black italic">Upcoming Booked <span className="text-primary not-italic">Mock Sessions.</span></h3>
        <Card className="shadow-none p-0 overflow-hidden border-2">
          {slots.length === 0 ? (
            <div className="p-8 text-center space-y-3">
              <CalendarDays className="size-8 text-muted-foreground mx-auto opacity-55" />
              <p className="text-sm font-bold text-muted-foreground">No upcoming booked mock sessions. Select a mentor to book slots below!</p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent bg-muted/30">
                  <th className="p-4 text-xs font-black uppercase tracking-wider text-muted-foreground">Mentor</th>
                  <th className="p-4 text-xs font-black uppercase tracking-wider text-muted-foreground">Date & Time</th>
                  <th className="p-4 text-xs font-black uppercase tracking-wider text-muted-foreground">Duration</th>
                  <th className="p-4 text-xs font-black uppercase tracking-wider text-muted-foreground">Focus / Notes</th>
                  <th className="p-4 text-xs font-black uppercase tracking-wider text-muted-foreground">Status</th>
                  <th className="p-4 text-xs font-black uppercase tracking-wider text-muted-foreground text-right">Actions</th>
                </TableRow>
              </TableHeader>
              <TableBody>
                {slots.map((slot) => (
                  <TableRow key={slot.id} className="hover:bg-muted/20">
                    <td className="p-4 text-sm font-black text-foreground">
                      <div className="flex items-center gap-2">
                        <Avatar className="size-7 border">
                          <AvatarImage src={slot.mentor?.avatar || ""} />
                          <AvatarFallback className="font-bold">{slot.mentor?.name?.charAt(0) || "M"}</AvatarFallback>
                        </Avatar>
                        <span>{slot.mentor?.name || "Alumni Mentor"}</span>
                      </div>
                    </td>
                    <td className="p-4 text-sm font-bold text-foreground">{formatDateTime(slot.dateTime)}</td>
                    <td className="p-4 text-sm font-medium text-muted-foreground">{slot.duration} Mins</td>
                    <td className="p-4 text-xs font-medium text-muted-foreground italic max-w-xs truncate">
                      "{slot.notes || "General consultation"}"
                    </td>
                    <td className="p-4">
                      <Badge className="bg-primary border-none text-[9px] font-black uppercase tracking-widest h-6 px-3.5">
                        Booked
                      </Badge>
                    </td>
                    <td className="p-4 text-right">
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        onClick={() => cancelSlotMutation.mutate(slot.id)}
                        className="text-destructive hover:bg-destructive/10 font-bold text-xs"
                      >
                        Cancel Meeting
                      </Button>
                    </td>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </Card>
      </div>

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
                    className="pl-10 h-11 bg-background"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
            </div>
            <div className="flex flex-wrap items-center gap-3">
                <Select defaultValue="All">
                    <SelectTrigger className="w-[160px] !h-11 font-bold bg-background">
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
                    <SelectTrigger className="w-[160px] !h-11 font-bold bg-background">
                        <SelectValue placeholder="Company Type" />
                    </SelectTrigger>
                    <SelectContent className="font-bold">
                        <SelectItem value="All">Company Type</SelectItem>
                        <SelectItem value="FAANG">FAANG</SelectItem>
                        <SelectItem value="Startup">Startup</SelectItem>
                    </SelectContent>
                </Select>
                <Select defaultValue="All">
                    <SelectTrigger className="w-[120px] !h-11 font-bold bg-background">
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
                <MentorCard 
                  key={mentor.id} 
                  mentor={mentor} 
                  onRequest={handleRequest} 
                  onBookSession={handleBookSession} 
                />
            ))}
        </div>
      </div>
    </div>
  )

  const renderAlumniView = () => (
    <div className="space-y-10 animate-in fade-in duration-1000">
      {/* Top Section - Status & Availability Management */}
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

      {/* Booking Slot Scheduling Form */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Form: Create Availability Slot */}
        <Card className="lg:col-span-1 shadow-sm border-2 border-border/40 bg-card/60">
          <CardHeader className="border-b pb-6">
            <h3 className="text-lg font-black italic">Schedule Availability <span className="text-primary not-italic">Slot.</span></h3>
            <p className="text-xs font-bold text-muted-foreground">Volunteer calendar slots for students to book mock interviews.</p>
          </CardHeader>
          <CardContent className="p-6">
            {alumniSlotError && (
              <div className="p-3 rounded-xl bg-destructive/10 border border-destructive/20 text-destructive text-xs font-bold mb-4 flex items-center gap-2">
                <AlertCircle className="size-4" />
                {alumniSlotError}
              </div>
            )}
            <form onSubmit={handleCreateSlotSubmit} className="space-y-4">
              <div className="grid gap-1.5">
                <Label htmlFor="slot-date">Availability Date *</Label>
                <Input 
                  id="slot-date"
                  type="date"
                  value={slotDate}
                  onChange={(e) => setSlotDate(e.target.value)}
                  className="bg-background font-bold h-10"
                  required
                />
              </div>
              <div className="grid gap-1.5">
                <Label htmlFor="slot-time">Start Time *</Label>
                <Input 
                  id="slot-time"
                  type="time"
                  value={slotTime}
                  onChange={(e) => setSlotTime(e.target.value)}
                  className="bg-background font-bold h-10"
                  required
                />
              </div>
              <div className="grid gap-1.5">
                <Label htmlFor="slot-duration">Duration (Minutes)</Label>
                <Select value={slotDuration} onValueChange={setSlotDuration}>
                  <SelectTrigger className="h-10 font-bold bg-background">
                    <SelectValue placeholder="Duration" />
                  </SelectTrigger>
                  <SelectContent className="font-bold">
                    <SelectItem value="15">15 Minutes</SelectItem>
                    <SelectItem value="30">30 Minutes</SelectItem>
                    <SelectItem value="45">45 Minutes</SelectItem>
                    <SelectItem value="60">60 Minutes</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-1.5">
                <Label htmlFor="slot-notes">Topic Notes / Meeting Link</Label>
                <Textarea 
                  id="slot-notes"
                  placeholder="e.g. Google Meet link, SDE portfolio review..."
                  value={slotNotes}
                  onChange={(e) => setSlotNotes(e.target.value)}
                  className="min-h-[80px] bg-background rounded-2xl p-3 text-xs"
                />
              </div>
              <Button type="submit" className="w-full font-bold h-10 gap-2">
                <Plus className="size-4" /> Add Slot
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Right Table: Managed Slots */}
        <Card className="lg:col-span-2 shadow-sm border-2 border-border/40 bg-card/60">
          <CardHeader className="border-b pb-6">
            <h3 className="text-lg font-black italic">Scheduled Slots <span className="text-primary not-italic">Directory.</span></h3>
            <p className="text-xs font-bold text-muted-foreground">Manage your availability and booked mock sessions.</p>
          </CardHeader>
          <CardContent className="p-0 overflow-hidden">
            {slots.length === 0 ? (
              <div className="p-12 text-center space-y-3">
                <Calendar className="size-8 text-muted-foreground mx-auto opacity-55" />
                <p className="text-sm font-bold text-muted-foreground">No slots created yet. Use the scheduler panel on the left to add availabilities!</p>
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-transparent bg-muted/30">
                    <th className="p-4 text-xs font-black uppercase tracking-wider text-muted-foreground">Date & Time</th>
                    <th className="p-4 text-xs font-black uppercase tracking-wider text-muted-foreground">Duration</th>
                    <th className="p-4 text-xs font-black uppercase tracking-wider text-muted-foreground">Topic / Links</th>
                    <th className="p-4 text-xs font-black uppercase tracking-wider text-muted-foreground">Status</th>
                    <th className="p-4 text-xs font-black uppercase tracking-wider text-muted-foreground">Student Booking</th>
                    <th className="p-4 text-xs font-black uppercase tracking-wider text-muted-foreground text-right">Actions</th>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {slots.map((slot) => (
                    <TableRow key={slot.id} className="hover:bg-muted/20">
                      <td className="p-4 text-sm font-bold text-foreground">{formatDateTime(slot.dateTime)}</td>
                      <td className="p-4 text-sm font-medium text-muted-foreground">{slot.duration} Min</td>
                      <td className="p-4 text-xs font-medium text-muted-foreground max-w-[150px] truncate">
                        {slot.notes || "General Guidance"}
                      </td>
                      <td className="p-4">
                        <Badge className={`${
                          slot.status === 'Booked' ? 'bg-primary' : 'bg-green-500'
                        } border-none font-bold text-[9px] uppercase tracking-widest h-6 px-3`}>
                          {slot.status}
                        </Badge>
                      </td>
                      <td className="p-4 text-xs font-medium">
                        {slot.bookedBy ? (
                          <div className="flex flex-col gap-0.5">
                            <span className="font-bold text-foreground">{slot.bookedBy.name}</span>
                            <span className="text-muted-foreground text-[10px]">{slot.bookedBy.email}</span>
                          </div>
                        ) : (
                          <span className="text-muted-foreground italic">Unbooked</span>
                        )}
                      </td>
                      <td className="p-4 text-right">
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          onClick={() => cancelSlotMutation.mutate(slot.id)}
                          className="h-8 w-8 text-destructive hover:bg-destructive/10 rounded-full"
                        >
                          <Trash2 className="size-4" />
                        </Button>
                      </td>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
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

        {/* Request mentorship dialog (General) */}
        <RequestDialog 
          mentor={selectedMentor} 
          open={requestDialogOpen} 
          onOpenChange={setRequestDialogOpen} 
          onSubmit={() => setRequestDialogOpen(false)}
        />

        {/* Booking Slots Dialog */}
        <Dialog open={!!bookingMentor} onOpenChange={(open) => !open && setBookingMentor(null)}>
          <DialogContent className="sm:max-w-[500px] p-0 overflow-hidden border-none shadow-2xl rounded-3xl">
            <div className="bg-primary/5 p-8 pb-4">
              <DialogHeader className="space-y-3">
                <DialogTitle className="text-2xl font-black italic">
                  Book Mock <span className="text-primary not-italic">Interview.</span>
                </DialogTitle>
                <DialogDescription className="font-medium text-muted-foreground/80">
                  Select an available calendar slot with <span className="font-bold text-foreground">{bookingMentor?.name}</span> to schedule.
                </DialogDescription>
              </DialogHeader>
            </div>

            <div className="p-8 pt-4 space-y-6">
              {bookingError && (
                <div className="p-3 rounded-xl bg-destructive/10 border border-destructive/20 text-destructive text-xs font-bold flex items-center gap-2">
                  <AlertCircle className="size-4" />
                  {bookingError}
                </div>
              )}
              
              <div className="space-y-3">
                <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground ml-1">Available Slots</Label>
                <div className="grid grid-cols-1 gap-2.5 max-h-48 overflow-y-auto pr-1">
                  {availableSlotsList.map((slot: any) => {
                    const isSelected = selectedSlotId === slot.id
                    return (
                      <button
                        key={slot.id}
                        type="button"
                        onClick={() => setSelectedSlotId(slot.id)}
                        className={`w-full flex items-center justify-between p-4 border rounded-2xl transition-all font-bold text-sm text-left ${
                          isSelected 
                            ? 'border-primary bg-primary/5 text-primary ring-2 ring-primary/20' 
                            : 'border-border/60 hover:bg-muted/30'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <CalendarDays className={`size-4 ${isSelected ? 'text-primary' : 'text-muted-foreground'}`} />
                          <div className="flex flex-col">
                            <span className="text-foreground">{formatDateTime(slot.dateTime)}</span>
                            <span className="text-[10px] text-muted-foreground font-medium pt-0.5">{slot.notes || "Mock Interview"}</span>
                          </div>
                        </div>
                        <Badge variant="outline" className="text-[10px] h-6 px-2.5 border-primary/25 text-primary">
                          {slot.duration} Mins
                        </Badge>
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground ml-1">Briefly outline your meeting focus</Label>
                <Textarea 
                  placeholder="e.g. SDE-1 mock coding feedback, portfolio evaluation..."
                  value={studentBookingNotes}
                  onChange={(e) => setStudentBookingNotes(e.target.value)}
                  className="min-h-[80px] bg-muted/5 rounded-2xl border-2 focus-visible:border-primary p-3 text-xs resize-none"
                />
              </div>
            </div>

            <DialogFooter className="p-8 pt-0 flex gap-3">
              <Button variant="ghost" onClick={() => setBookingMentor(null)} className="grow h-12 font-bold rounded-2xl">
                Cancel
              </Button>
              <Button 
                onClick={() => {
                  if (!selectedSlotId) return
                  bookSlotMutation.mutate({
                    slotId: selectedSlotId,
                    notes: studentBookingNotes
                  })
                }} 
                disabled={!selectedSlotId || bookSlotMutation.isPending}
                className="grow px-8 h-12 font-black uppercase tracking-widest text-xs rounded-2xl"
              >
                Confirm Booking
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
    </div>
  )
}
