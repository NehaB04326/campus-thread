"use client"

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
import { MoreVertical, ExternalLink, Pencil, PowerOff } from "lucide-react"

const JOBS_DATA = [
  { id: 1, title: "SDE Intern", dept: "CSE/IT", applicants: 145, shortlisted: 32, status: "Active", date: "Apr 02, 2024" },
  { id: 2, title: "QA Engineer", dept: "All Depts", applicants: 52, shortlisted: 12, status: "Active", date: "Apr 05, 2024" },
  { id: 3, title: "Backend Developer", dept: "CSE", applicants: 98, shortlisted: 23, status: "Active", date: "Mar 28, 2024" },
  { id: 4, title: "UI/UX Designer", dept: "IT/Electronics", applicants: 34, shortlisted: 0, status: "Closed", date: "Mar 15, 2024" },
]

export function JobPostsTable() {
  return (
    <div className="space-y-4 rounded-3xl border-2 border-border/40 bg-card/50 p-6 shadow-sm">
      <div className="flex items-center justify-between mb-2">
          <h3 className="text-xl font-black tracking-tight">My Job Posts</h3>
          <Button variant="outline" className="font-bold border-2 rounded-xl text-xs h-8">
              Post New Job
          </Button>
      </div>

      <div className="rounded-2xl border-2 border-border/40 overflow-hidden">
          <Table>
              <TableHeader className="bg-muted/30">
                  <TableRow className="hover:bg-transparent border-b-2">
                      <TableHead className="font-black text-[10px] uppercase tracking-widest h-12">Job Title</TableHead>
                      <TableHead className="font-black text-[10px] uppercase tracking-widest h-12">Dept</TableHead>
                      <TableHead className="font-black text-[10px] uppercase tracking-widest h-12 text-center">Applicants</TableHead>
                      <TableHead className="font-black text-[10px] uppercase tracking-widest h-12 text-center">Shortlisted</TableHead>
                      <TableHead className="font-black text-[10px] uppercase tracking-widest h-12">Status</TableHead>
                      <TableHead className="font-black text-[10px] uppercase tracking-widest h-12 text-right">Actions</TableHead>
                  </TableRow>
              </TableHeader>
              <TableBody>
                  {JOBS_DATA.map((job) => (
                      <TableRow key={job.id} className="hover:bg-primary/[0.02] border-border/40">
                          <TableCell className="font-bold text-sm">{job.title}</TableCell>
                          <TableCell className="text-sm font-semibold text-muted-foreground">{job.dept}</TableCell>
                          <TableCell className="text-center">
                              <Badge variant="secondary" className="font-bold bg-muted/50 rounded-lg">{job.applicants}</Badge>
                          </TableCell>
                          <TableCell className="text-center">
                              <Badge variant="outline" className="font-bold border-primary/30 text-primary rounded-lg">{job.shortlisted}</Badge>
                          </TableCell>
                          <TableCell>
                              <Badge className={`${job.status === 'Active' ? 'bg-green-500' : 'bg-gray-500'} text-white border-none font-bold text-[10px] px-2 rounded-full`}>
                                  {job.status}
                              </Badge>
                          </TableCell>
                          <TableCell className="text-right">
                              <div className="flex items-center justify-end gap-1">
                                  <Button size="icon" variant="ghost" className="size-8 rounded-lg text-muted-foreground hover:text-primary">
                                      <ExternalLink className="size-4" />
                                  </Button>
                                  <Button size="icon" variant="ghost" className="size-8 rounded-lg text-muted-foreground hover:text-primary">
                                      <Pencil className="size-4" />
                                  </Button>
                                  <Button size="icon" variant="ghost" className="size-8 rounded-lg text-muted-foreground hover:text-red-500">
                                      <PowerOff className="size-4" />
                                  </Button>
                              </div>
                          </TableCell>
                      </TableRow>
                  ))}
              </TableBody>
          </Table>
      </div>
    </div>
  )
}
