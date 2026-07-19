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
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Building2, Loader2 } from "lucide-react"

export function DriveTable() {
  const [drives, setDrives] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  const fetchDrives = async () => {
    try {
      const res = await fetch("/api/jobs")
      if (res.ok) {
        const data = await res.json()
        if (data.length > 0) {
          // Map backend jobs to drive list format
          const mapped = data.map((job: any, index: number) => ({
            id: job.id,
            company: job.company,
            role: job.title,
            date: job.postedAt || "Recently",
            registered: 45 + (index * 12) % 150, // mock registrations
            status: "Active",
            color: "bg-green-500",
          }))
          setDrives(mapped)
        } else {
          setDrives([])
        }
      }
    } catch (err) {
      console.error("Error fetching jobs for drives table:", err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchDrives()
  }, [])

  // Default backup list if DB has no posted jobs yet
  const displayDrives = drives.length > 0 ? drives : [
    { id: 1, company: "Google", role: "Software Engineer", date: "Apr 18, 2026", registered: 145, status: "Active", color: "bg-green-500" },
    { id: 2, company: "Microsoft", role: "SDE Intern", date: "Apr 20, 2026", registered: 210, status: "Active", color: "bg-green-500" },
    { id: 3, company: "TCS", role: "System Engineer", date: "May 02, 2026", registered: 380, status: "Upcoming", color: "bg-blue-500" },
    { id: 4, company: "Amazon", role: "Cloud Architect", date: "Apr 15, 2026", registered: 90, status: "Closed", color: "bg-gray-500" },
  ]

  return (
    <div className="space-y-4 rounded-3xl border-2 border-border/40 bg-card/50 p-6 shadow-sm">
      <div className="flex items-center justify-between px-1 mb-2">
          <div className="flex items-center gap-2">
              <Building2 className="size-5 text-primary" />
              <h3 className="text-xl font-black tracking-tight">Active Job Drives</h3>
          </div>
          <Button variant="outline" className="font-bold border-2 rounded-xl text-xs h-8" onClick={fetchDrives}>
              Refresh Drives
          </Button>
      </div>

      <div className="rounded-2xl border-2 border-border/40 overflow-hidden bg-card/50 backdrop-blur-sm shadow-sm">
        {loading ? (
          <div className="flex justify-center items-center py-8">
            <Loader2 className="size-6 animate-spin text-primary" />
          </div>
        ) : (
          <Table>
              <TableHeader className="bg-muted/30">
                  <TableRow className="hover:bg-transparent border-b-2">
                      <TableHead className="font-black text-[10px] uppercase tracking-widest h-12">Company</TableHead>
                      <TableHead className="font-black text-[10px] uppercase tracking-widest h-12">Target Role</TableHead>
                      <TableHead className="font-black text-[10px] uppercase tracking-widest h-12">Drive Date/Posted</TableHead>
                      <TableHead className="font-black text-[10px] uppercase tracking-widest h-12 text-center">Registrations</TableHead>
                      <TableHead className="font-black text-[10px] uppercase tracking-widest h-12 text-right">Status</TableHead>
                  </TableRow>
              </TableHeader>
              <TableBody>
                  {displayDrives.map((drive) => (
                      <TableRow key={drive.id} className="hover:bg-primary/[0.02] border-border/40 cursor-pointer">
                          <TableCell className="font-bold text-sm tracking-tight">{drive.company}</TableCell>
                          <TableCell className="text-sm font-semibold text-muted-foreground">{drive.role}</TableCell>
                          <TableCell className="text-sm font-medium text-muted-foreground">{drive.date}</TableCell>
                          <TableCell className="text-center">
                              <Badge variant="outline" className="font-bold border-2 rounded-lg">
                                  {drive.registered}
                              </Badge>
                          </TableCell>
                          <TableCell className="text-right">
                              <Badge className={`${drive.color} text-white border-none font-bold text-[10px] px-2.5 rounded-full`}>
                                  {drive.status}
                              </Badge>
                          </TableCell>
                      </TableRow>
                  ))}
              </TableBody>
          </Table>
        )}
      </div>
    </div>
  )
}
