"use client"

import { useState, useEffect, useMemo } from "react"
import { PageHeader } from "@/components/shared/PageHeader"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select"
import { 
  Search, 
  Filter, 
  Download, 
  Copy, 
  Check, 
  Users, 
  Sparkles, 
  GraduationCap, 
  CheckCircle,
  FileCheck,
  X,
  Loader2
} from "lucide-react"

export default function StudentsPage() {
  const [students, setStudents] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Filters state
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedDept, setSelectedDept] = useState("All")
  const [minCgpa, setMinCgpa] = useState("All")
  const [selectedSkill, setSelectedSkill] = useState("All")

  // Shortlist state
  const [shortlistedIds, setShortlistedIds] = useState<string[]>([])
  const [copied, setCopied] = useState(false)

  // Fetch students
  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const res = await fetch("/api/students")
        if (!res.ok) {
          throw new Error("Failed to load students directory")
        }
        const data = await res.json()
        setStudents(data)
      } catch (err: any) {
        console.error(err)
        setError(err.message || "An unexpected error occurred.")
      } finally {
        setLoading(false)
      }
    }
    fetchStudents()
  }, [])

  // Collect all departments and skills present for filters
  const departmentsList = useMemo(() => {
    const depts = new Set<string>()
    students.forEach(s => {
      if (s.studentProfile?.department) {
        depts.add(s.studentProfile.department)
      }
    })
    return Array.from(depts)
  }, [students])

  const skillsList = useMemo(() => {
    const skills = new Set<string>()
    students.forEach(s => {
      if (s.studentProfile?.skills && Array.isArray(s.studentProfile.skills)) {
        s.studentProfile.skills.forEach((skill: string) => skills.add(skill))
      }
    })
    return Array.from(skills)
  }, [students])

  // Filter logic
  const filteredStudents = useMemo(() => {
    return students.filter(student => {
      const profile = student.studentProfile || {}
      
      // 1. Search Query
      const query = searchQuery.toLowerCase().trim()
      const matchesSearch = !query || 
        student.name.toLowerCase().includes(query) ||
        student.email.toLowerCase().includes(query) ||
        (student.rollNumber && student.rollNumber.toLowerCase().includes(query)) ||
        (profile.branch && profile.branch.toLowerCase().includes(query))

      // 2. Department
      const matchesDept = selectedDept === "All" || profile.department === selectedDept

      // 3. Minimum CGPA
      const matchesCgpa = minCgpa === "All" || (profile.cgpa && Number(profile.cgpa) >= Number(minCgpa))

      // 4. Skills
      const matchesSkill = selectedSkill === "All" || (profile.skills && profile.skills.includes(selectedSkill))

      return matchesSearch && matchesDept && matchesCgpa && matchesSkill
    })
  }, [students, searchQuery, selectedDept, minCgpa, selectedSkill])

  // Shortlist handling
  const toggleShortlist = (id: string) => {
    setShortlistedIds(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    )
  }

  // Copy shortlisted emails to clipboard
  const copyShortlistedEmails = () => {
    const shortlistedEmails = students
      .filter(s => shortlistedIds.includes(s.id))
      .map(s => s.email)
      .join(", ")

    if (shortlistedEmails) {
      navigator.clipboard.writeText(shortlistedEmails)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  // Export shortlisted list to CSV
  const exportCSV = () => {
    const shortlistedStudents = students.filter(s => shortlistedIds.includes(s.id))
    if (shortlistedStudents.length === 0) return

    const headers = ["Roll Number", "Name", "Email", "Phone", "Department", "Branch", "CGPA"]
    const rows = shortlistedStudents.map(s => [
      s.rollNumber || "",
      s.name,
      s.email,
      s.phone || "",
      s.studentProfile?.department || "",
      s.studentProfile?.branch || "",
      s.studentProfile?.cgpa || ""
    ])

    const csvContent = "data:text/csv;charset=utf-8," 
      + [headers.join(","), ...rows.map(e => e.map(val => `"${val}"`).join(","))].join("\n")

    const encodedUri = encodeURI(csvContent)
    const link = document.createElement("a")
    link.setAttribute("href", encodedUri)
    link.setAttribute("download", `Shortlisted_Students_${new Date().toISOString().slice(0, 10)}.csv`)
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-1000 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <PageHeader
          title="Student Registry"
          description="Browse candidate profiles, verify academic credentials, and compile placement shortlists."
        />
        
        {shortlistedIds.length > 0 && (
          <div className="flex items-center gap-3 self-start md:self-auto bg-muted/40 p-2 rounded-2xl border-2 border-border/40">
            <span className="text-xs font-black tracking-widest text-primary uppercase ml-2">
              {shortlistedIds.length} Selected
            </span>
            <Button size="sm" variant="ghost" onClick={copyShortlistedEmails} className="h-9 px-3 gap-1 font-bold text-xs">
              {copied ? <Check className="size-3.5 text-green-500" /> : <Copy className="size-3.5" />}
              {copied ? "Copied" : "Copy Emails"}
            </Button>
            <Button size="sm" onClick={exportCSV} className="h-9 px-3 gap-1 font-bold text-xs">
              <Download className="size-3.5" />
              Export CSV
            </Button>
            <Button size="sm" variant="ghost" onClick={() => setShortlistedIds([])} className="h-9 w-9 p-0 text-muted-foreground hover:text-foreground">
              <X className="size-4" />
            </Button>
          </div>
        )}
      </div>

      {/* Loading & Error States */}
      {loading ? (
        <div className="flex flex-col items-center justify-center py-24 bg-card/30 rounded-3xl border-2 border-dashed">
          <Loader2 className="size-8 text-primary animate-spin mb-3" />
          <p className="text-sm font-bold text-muted-foreground">Retrieving student directories...</p>
        </div>
      ) : error ? (
        <div className="p-8 rounded-3xl bg-destructive/5 text-destructive font-bold text-center border-2 border-destructive/20 max-w-md mx-auto">
          {error}
        </div>
      ) : (
        <div className="space-y-6">
          {/* SEARCH & FILTERS BAR */}
          <Card className="shadow-none border-2 border-border/40 overflow-hidden bg-card/60 backdrop-blur-sm">
            <CardContent className="p-4 flex flex-col lg:flex-row gap-4 items-center">
              {/* Search input */}
              <div className="relative flex-1 w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                <Input
                  placeholder="Search by name, roll, or specialization..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 h-11 rounded-xl"
                />
              </div>

              {/* Dropdowns */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full lg:w-auto shrink-0">
                <div className="flex items-center gap-2">
                  <Filter className="size-4 text-muted-foreground shrink-0 hidden sm:block" />
                  <Select value={selectedDept} onValueChange={setSelectedDept}>
                    <SelectTrigger className="w-full sm:w-[180px] h-11 font-bold rounded-xl">
                      <SelectValue placeholder="All Departments" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="All">All Departments</SelectItem>
                      {departmentsList.map(dept => (
                        <SelectItem key={dept} value={dept}>{dept}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <Select value={minCgpa} onValueChange={setMinCgpa}>
                  <SelectTrigger className="w-full sm:w-[150px] h-11 font-bold rounded-xl">
                    <SelectValue placeholder="Min CGPA" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="All">Any CGPA</SelectItem>
                    <SelectItem value="6.0">≥ 6.0 CGPA</SelectItem>
                    <SelectItem value="7.0">≥ 7.0 CGPA</SelectItem>
                    <SelectItem value="8.0">≥ 8.0 CGPA</SelectItem>
                    <SelectItem value="9.0">≥ 9.0 CGPA</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={selectedSkill} onValueChange={setSelectedSkill}>
                  <SelectTrigger className="w-full sm:w-[160px] h-11 font-bold rounded-xl">
                    <SelectValue placeholder="Filter by Skill" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="All">Any Skill</SelectItem>
                    {skillsList.map(skill => (
                      <SelectItem key={skill} value={skill}>{skill}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* CANDIDATES TABLE */}
          {filteredStudents.length > 0 ? (
            <Card className="shadow-none border-2 border-border/40 overflow-hidden">
              <Table>
                <TableHeader className="bg-muted/40">
                  <TableRow className="border-b-2 hover:bg-transparent">
                    <TableHead className="h-12 font-black text-[10px] uppercase tracking-widest pl-6">Roll No.</TableHead>
                    <TableHead className="h-12 font-black text-[10px] uppercase tracking-widest">Candidate</TableHead>
                    <TableHead className="h-12 font-black text-[10px] uppercase tracking-widest">Dept & Branch</TableHead>
                    <TableHead className="h-12 font-black text-[10px] uppercase tracking-widest text-center">Semester</TableHead>
                    <TableHead className="h-12 font-black text-[10px] uppercase tracking-widest text-center">CGPA</TableHead>
                    <TableHead className="h-12 font-black text-[10px] uppercase tracking-widest">Core Skills</TableHead>
                    <TableHead className="h-12 font-black text-[10px] uppercase tracking-widest text-right pr-6">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredStudents.map((student) => {
                    const profile = student.studentProfile || {}
                    const isShortlisted = shortlistedIds.includes(student.id)

                    return (
                      <TableRow key={student.id} className="border-border/40 hover:bg-primary/[0.01]">
                        <TableCell className="font-bold text-sm text-muted-foreground pl-6">
                          {student.rollNumber || "N/A"}
                        </TableCell>
                        <TableCell>
                          <div className="flex flex-col">
                            <span className="font-black text-sm text-foreground">{student.name}</span>
                            <span className="text-xs text-muted-foreground">{student.email}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex flex-col">
                            <span className="font-bold text-sm">{profile.department || "Unconfigured"}</span>
                            <span className="text-xs text-muted-foreground font-medium">{profile.branch || "General Course"}</span>
                          </div>
                        </TableCell>
                        <TableCell className="text-center font-bold text-sm">
                          {profile.semester || "N/A"}
                        </TableCell>
                        <TableCell className="text-center">
                          <span className="font-black text-sm text-primary">{profile.cgpa || "N/A"}</span>
                        </TableCell>
                        <TableCell>
                          <div className="flex flex-wrap gap-1 max-w-[280px]">
                            {profile.skills && profile.skills.length > 0 ? (
                              profile.skills.slice(0, 3).map((skill: string) => (
                                <Badge key={skill} variant="secondary" className="text-[10px] font-bold px-2 py-0.5 rounded-lg">
                                  {skill}
                                </Badge>
                              ))
                            ) : (
                              <span className="text-xs text-muted-foreground/60 italic font-medium">None added</span>
                            )}
                            {profile.skills && profile.skills.length > 3 && (
                              <span className="text-[10px] font-bold text-muted-foreground shrink-0 leading-normal pl-1">
                                +{profile.skills.length - 3}
                              </span>
                            )}
                          </div>
                        </TableCell>
                        <TableCell className="text-right pr-6">
                          <Button
                            size="sm"
                            variant={isShortlisted ? "default" : "outline"}
                            onClick={() => toggleShortlist(student.id)}
                            className="font-bold rounded-xl text-xs h-9 px-4 gap-1.5 transition-all"
                          >
                            {isShortlisted ? (
                              <>
                                <FileCheck className="size-3.5" />
                                Shortlisted
                              </>
                            ) : (
                              "Shortlist"
                            )}
                          </Button>
                        </TableCell>
                      </TableRow>
                    )
                  })}
                </TableBody>
              </Table>
            </Card>
          ) : (
            <div className="text-center py-20 text-muted-foreground border-2 border-dashed rounded-3xl bg-card/20 space-y-2">
              <Users className="size-8 mx-auto text-muted-foreground/50 mb-2" />
              <p className="font-bold text-base">No candidates match your filter selection.</p>
              <p className="text-sm text-muted-foreground max-w-xs mx-auto">Try clearing search parameters or adjusting minimum grades.</p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
