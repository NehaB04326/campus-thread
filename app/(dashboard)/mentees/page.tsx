"use client"

import { useState, useEffect } from "react"
import { useUser } from "@/hooks/use-user"
import { PageHeader } from "@/components/shared/PageHeader"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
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
  Users,
  Calendar,
  Star,
  Loader2,
  CheckCircle2,
  XCircle,
  Plus
} from "lucide-react"

// Mock fallbacks
import { 
  ALUMNI_ACTIVE_MENTEES, 
  ALUMNI_SESSION_HISTORY 
} from "@/lib/constants/mentorship"

// Sub component
import { MenteeCard } from "@/components/modules/mentorship/MenteeCard"

export default function MenteesPage() {
  const { user } = useUser()
  const [loading, setLoading] = useState(false)
  const [isAvailable, setIsAvailable] = useState(true)

  // DB Data
  const [dbConnections, setDbConnections] = useState<any[]>([])
  const [sessions, setSessions] = useState<any[]>(ALUMNI_SESSION_HISTORY)

  // Fetch connections (requests & active)
  const fetchMentorshipData = async () => {
    setLoading(true)
    try {
      const res = await fetch("/api/mentorship")
      if (res.ok) {
        const data = await res.json()
        setDbConnections(data)
      }
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (user) {
      fetchMentorshipData()
    }
  }, [user])

  const handleAction = async (mentorshipId: string, action: "Accepted" | "Declined") => {
    try {
      const res = await fetch("/api/mentorship", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mentorshipId, action }),
      })
      if (res.ok) {
        fetchMentorshipData()
      }
    } catch (err) {
      console.error(err)
    }
  }

  if (user?.role !== "alumni") {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-4 animate-in fade-in duration-500">
        <div className="w-20 h-20 bg-muted rounded-2xl flex items-center justify-center border-2 border-dashed">
            <Users className="size-10 text-muted-foreground/40" />
        </div>
        <div className="space-y-1">
            <h2 className="text-xl font-black italic">Access Restricted.</h2>
            <p className="text-sm text-muted-foreground max-w-xs mx-auto">
                Only alumni can manage active mentees and respond to student mentorship requests.
            </p>
        </div>
      </div>
    )
  }

  // Filter incoming pending requests
  const pendingRequests = dbConnections.filter(c => c.status === "Pending")
  // Filter active accepted connections
  const dbActiveMentees = dbConnections.filter(c => c.status === "Accepted")

  return (
    <div className="space-y-8 animate-in fade-in duration-1000 max-w-7xl mx-auto pb-12">
      <PageHeader 
        title="Mentees Manager" 
        description="Review incoming requests, schedule sessions, and check mentee progress logs." 
      />

      {/* Top Impact Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1 shadow-none bg-primary/5 p-6 border-none flex flex-col justify-between space-y-6">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-black italic uppercase tracking-tight">Mentoring Status</h3>
              <Switch checked={isAvailable} onCheckedChange={setIsAvailable} />
            </div>
            {isAvailable ? (
              <Badge className="font-black bg-green-500 hover:bg-green-600 border-none uppercase tracking-widest px-4 h-7">
                Accepting Requests
              </Badge>
            ) : (
              <Badge variant="secondary" className="font-black uppercase tracking-widest px-4 h-7">
                Unavailable
              </Badge>
            )}
          </div>
          <div className="space-y-1 pt-2">
            <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Legacy Impact</p>
            <p className="text-base font-black italic">You've mentored <span className="text-primary not-italic">{dbActiveMentees.length + ALUMNI_ACTIVE_MENTEES.length} students</span> total.</p>
          </div>
        </Card>
        
        <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Card className="p-6 shadow-sm border border-border/40 flex flex-col justify-center gap-1">
            <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Active Mentees</span>
            <span className="text-3xl font-black text-foreground">{dbActiveMentees.length + ALUMNI_ACTIVE_MENTEES.length}</span>
          </Card>
          <Card className="p-6 shadow-sm border border-border/40 flex flex-col justify-center gap-1">
            <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Pending Requests</span>
            <span className="text-3xl font-black text-primary">{pendingRequests.length}</span>
          </Card>
          <Card className="p-6 shadow-sm border border-border/40 flex flex-col justify-center gap-1">
            <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Feedback Rating</span>
            <span className="text-3xl font-black text-yellow-500 flex items-center gap-1">4.9 <Star className="size-5 fill-yellow-500 text-yellow-500" /></span>
          </Card>
        </div>
      </div>

      {/* Incoming Requests Section */}
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <h3 className="text-xl font-black italic">Incoming <span className="text-primary not-italic">Requests.</span></h3>
          <Badge className="bg-primary/10 text-primary border-none font-black h-7 px-3">{pendingRequests.length} New</Badge>
        </div>

        <Card className="shadow-none border-2 border-border/40 overflow-hidden">
          {loading ? (
            <div className="flex justify-center py-10">
              <Loader2 className="size-6 animate-spin text-primary" />
            </div>
          ) : pendingRequests.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent bg-muted/30">
                  <TableHead className="font-bold">Student</TableHead>
                  <TableHead className="font-bold">Academic details</TableHead>
                  <TableHead className="font-bold">Type</TableHead>
                  <TableHead className="font-bold">Message</TableHead>
                  <TableHead className="text-right font-bold">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {pendingRequests.map((req) => {
                  const sp = req.student.studentProfile
                  return (
                    <TableRow key={req.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar className="w-10 h-10 border">
                            <AvatarImage src={req.student.avatar} />
                            <AvatarFallback className="font-bold">{req.student.name.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <div className="flex flex-col">
                            <span className="font-bold text-sm leading-none">{req.student.name}</span>
                            <span className="text-[10px] text-muted-foreground font-semibold pt-1">B.Tech Student</span>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-col gap-0.5 text-xs">
                          <span className="font-bold leading-none">{sp?.branch || "CSE"} • {sp?.semester || "6th Sem"}</span>
                          <span className="text-[10px] text-primary font-black">{sp?.cgpa || "8.5"} CGPA</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="secondary" className="text-[9px] font-bold h-6 uppercase tracking-wider bg-primary/10 text-primary border-none">
                          {req.type}
                        </Badge>
                      </TableCell>
                      <TableCell className="max-w-[250px]">
                        <p className="text-xs font-semibold text-muted-foreground line-clamp-1 italic">
                          "{req.message || "Hi, I am looking for your career guidance."}"
                        </p>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="h-8 px-3 font-black text-[10px] uppercase tracking-widest border-green-500/50 text-green-600 hover:bg-green-50"
                            onClick={() => handleAction(req.id, "Accepted")}
                          >
                            Accept
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            className="h-8 font-black text-[10px] uppercase tracking-widest text-destructive hover:bg-destructive/5"
                            onClick={() => handleAction(req.id, "Declined")}
                          >
                            Decline
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          ) : (
            <div className="text-center py-10 text-muted-foreground text-sm font-semibold italic">
              No pending mentorship requests found.
            </div>
          )}
        </Card>
      </div>

      {/* Active Mentees Section */}
      <div className="space-y-4">
        <h3 className="text-xl font-black italic">Active <span className="text-primary not-italic">Mentees.</span></h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* PostgreSQL Active Mentees */}
          {dbActiveMentees.map((c) => {
            const sp = c.student.studentProfile
            return (
              <MenteeCard 
                key={c.id} 
                mentee={{
                  id: c.id,
                  name: c.student.name,
                  avatar: c.student.avatar || "/avatars/default.jpg",
                  department: sp?.branch || "CSE",
                  year: sp?.semester ? `${sp.semester} Sem` : "3rd Year",
                  cgpa: sp?.cgpa || "8.5",
                  currentFocus: c.type,
                  lastInteraction: "Just connected",
                  progressNote: "Awaiting first session alignment.",
                  status: "All"
                }} 
              />
            )
          })}

          {/* Static fallbacks */}
          {ALUMNI_ACTIVE_MENTEES.map((m) => (
            <MenteeCard key={m.id} mentee={m} />
          ))}
        </div>
      </div>

      {/* Sessions History Section */}
      <div className="space-y-4">
        <h3 className="text-xl font-black italic">Past <span className="text-primary not-italic">Sessions.</span></h3>
        <Card className="shadow-none border-2 border-border/40 overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent bg-muted/30">
                <TableHead className="font-bold">Mentee</TableHead>
                <TableHead className="font-bold">Date</TableHead>
                <TableHead className="font-bold">Duration</TableHead>
                <TableHead className="font-bold">Type</TableHead>
                <TableHead className="font-bold">Session Notes</TableHead>
                <TableHead className="text-right font-bold">Feedback</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sessions.map((sess) => (
                <TableRow key={sess.id}>
                  <TableCell className="font-bold text-sm text-foreground">{sess.menteeName}</TableCell>
                  <TableCell className="text-xs font-semibold text-muted-foreground">{sess.date}</TableCell>
                  <TableCell className="text-xs font-semibold text-muted-foreground">{sess.duration}</TableCell>
                  <TableCell>
                    <Badge variant="secondary" className="text-[9px] font-bold h-6 uppercase tracking-wider">{sess.type}</Badge>
                  </TableCell>
                  <TableCell className="max-w-[350px]">
                    <p className="text-xs text-muted-foreground font-medium line-clamp-1">{sess.notes}</p>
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
}
