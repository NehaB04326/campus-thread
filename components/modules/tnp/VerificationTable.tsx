"use client"

import { useState, useEffect } from "react"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Check, X, ShieldAlert, Loader2 } from "lucide-react"
import { ResumePreviewModal } from "@/components/modules/profile/ResumePreviewModal"

export function VerificationTable() {
  const [students, setStudents] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedStudent, setSelectedStudent] = useState<any>(null)
  const [isPreviewOpen, setIsPreviewOpen] = useState(false)

  const fetchStudents = async (showLoading = false) => {
    if (showLoading) setLoading(true)
    try {
      const res = await fetch("/api/students")
      if (res.ok) {
        const data = await res.json()
        // Filter students who have uploaded a resume but are not yet verified
        const pending = data.filter(
          (s: any) => s.studentProfile?.resumeName && !s.studentProfile?.resumeVerified
        )
        setStudents(pending)
      }
    } catch (err) {
      console.error("Error loading pending verifications:", err)
    } finally {
      if (showLoading) setLoading(false)
    }
  }

  useEffect(() => {
    fetchStudents(true)

    // Poll every 4 seconds for new uploads
    const interval = setInterval(() => {
      fetchStudents(false)
    }, 4000)

    return () => clearInterval(interval)
  }, [])

  const handleVerify = async (studentId: string, verify: boolean) => {
    try {
      const res = await fetch("/api/students", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          studentId,
          resumeVerified: verify,
        }),
      })

      if (res.ok) {
        // Remove from list or refresh
        fetchStudents(false)
      }
    } catch (err) {
      console.error("Failed to verify student:", err)
    }
  }

  return (
    <div className="space-y-4 rounded-3xl border-2 border-border/40 bg-card/50 p-6 shadow-sm">
      <div className="flex items-center justify-between px-1 mb-2">
          <div className="flex items-center gap-2">
              <ShieldAlert className="size-5 text-red-500" />
              <h3 className="text-xl font-black tracking-tight">Pending Verifications</h3>
              <Badge variant="destructive" className="ml-2 font-bold px-2 rounded-full h-5 text-[10px]">
                  {students.length} New
              </Badge>
          </div>
          <Button variant="link" className="font-bold text-primary px-0" onClick={() => fetchStudents(true)}>
              Refresh
          </Button>
      </div>

      <div className="rounded-2xl border-2 border-border/40 overflow-hidden bg-card/50 backdrop-blur-sm shadow-sm">
        {loading ? (
          <div className="flex justify-center items-center py-8">
            <Loader2 className="size-6 animate-spin text-primary" />
          </div>
        ) : students.length > 0 ? (
          <Table>
              <TableHeader className="bg-muted/30">
                  <TableRow className="hover:bg-transparent border-b-2">
                      <TableHead className="font-black text-[10px] uppercase tracking-widest h-12">Student</TableHead>
                      <TableHead className="font-black text-[10px] uppercase tracking-widest h-12">Roll No</TableHead>
                      <TableHead className="font-black text-[10px] uppercase tracking-widest h-12">Department</TableHead>
                      <TableHead className="font-black text-[10px] uppercase tracking-widest h-12">Resume</TableHead>
                      <TableHead className="font-black text-[10px] uppercase tracking-widest h-12 text-right">Actions</TableHead>
                  </TableRow>
              </TableHeader>
              <TableBody>
                  {students.map((student) => (
                      <TableRow key={student.id} className="hover:bg-primary/[0.02] border-border/40">
                          <TableCell className="font-bold text-sm tracking-tight">{student.name}</TableCell>
                          <TableCell className="text-sm font-semibold text-muted-foreground">{student.rollNumber || "N/A"}</TableCell>
                          <TableCell className="text-sm font-medium text-muted-foreground">{student.studentProfile?.department || "N/A"}</TableCell>
                          <TableCell className="text-sm font-medium text-muted-foreground truncate max-w-[150px]">
                            <span 
                              className="text-primary hover:underline cursor-pointer font-bold transition-all"
                              onClick={() => {
                                window.open(`/resumes/${student.studentProfile?.resumeName}`, "_blank")
                              }}
                            >
                              {student.studentProfile?.resumeName}
                            </span>
                          </TableCell>
                          <TableCell className="text-right">
                              <div className="flex items-center justify-end gap-2">
                                  <Button 
                                    size="icon" 
                                    variant="outline" 
                                    className="size-8 rounded-lg border-2 hover:bg-green-50 hover:text-green-600 hover:border-green-200 text-muted-foreground transition-colors"
                                    onClick={() => handleVerify(student.id, true)}
                                  >
                                    <Check className="size-4" />
                                  </Button>
                                  <Button 
                                    size="icon" 
                                    variant="outline" 
                                    className="size-8 rounded-lg border-2 hover:bg-red-50 hover:text-red-600 hover:border-red-200 text-muted-foreground transition-colors"
                                    onClick={() => handleVerify(student.id, false)}
                                  >
                                    <X className="size-4" />
                                  </Button>
                              </div>
                          </TableCell>
                      </TableRow>
                  ))}
              </TableBody>
          </Table>
        ) : (
          <div className="text-center py-8 text-sm font-bold text-muted-foreground italic bg-background/50">
            No pending resume verifications.
          </div>
        )}
      </div>

      <ResumePreviewModal 
        student={selectedStudent} 
        isOpen={isPreviewOpen} 
        onClose={() => setIsPreviewOpen(false)} 
      />
    </div>
  )
}
