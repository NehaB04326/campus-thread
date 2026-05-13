"use client"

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
import { Check, X, ShieldAlert } from "lucide-react"

const DUMMY_DATA = [
  { id: 1, name: "Sneha Kapoor", roll: "21CS101", dept: "Computer Science", date: "Apr 12, 10:30 AM" },
  { id: 2, name: "Vikram Singh", roll: "21ME045", dept: "Mechanical", date: "Apr 12, 09:15 AM" },
  { id: 3, name: "Aditya Nair", roll: "21IT023", dept: "Information Tech", date: "Apr 11, 04:45 PM" },
  { id: 4, name: "Priya Patel", roll: "21CE089", dept: "Civil Engineering", date: "Apr 11, 02:20 PM" },
  { id: 5, name: "Rohan Das", roll: "21EC056", dept: "Electronics", date: "Apr 10, 11:00 AM" },
]

export function VerificationTable() {
  return (
    <div className="space-y-4 rounded-3xl border-2 border-border/40 bg-card/50 p-6 shadow-sm">
      <div className="flex items-center justify-between px-1 mb-2">
          <div className="flex items-center gap-2">
              <ShieldAlert className="size-5 text-red-500" />
              <h3 className="text-xl font-black tracking-tight">Pending Verifications</h3>
              <Badge variant="destructive" className="ml-2 font-bold px-2 rounded-full h-5 text-[10px]">
                  12 New
              </Badge>
          </div>
          <Button variant="link" className="font-bold text-primary px-0">
              View All
          </Button>
      </div>

      <div className="rounded-2xl border-2 border-border/40 overflow-hidden bg-card/50 backdrop-blur-sm shadow-sm">
          <Table>
              <TableHeader className="bg-muted/30">
                  <TableRow className="hover:bg-transparent border-b-2">
                      <TableHead className="font-black text-[10px] uppercase tracking-widest h-12">Student</TableHead>
                      <TableHead className="font-black text-[10px] uppercase tracking-widest h-12">Roll No</TableHead>
                      <TableHead className="font-black text-[10px] uppercase tracking-widest h-12">Department</TableHead>
                      <TableHead className="font-black text-[10px] uppercase tracking-widest h-12">Submitted On</TableHead>
                      <TableHead className="font-black text-[10px] uppercase tracking-widest h-12 text-right">Actions</TableHead>
                  </TableRow>
              </TableHeader>
              <TableBody>
                  {DUMMY_DATA.map((student) => (
                      <TableRow key={student.id} className="hover:bg-primary/[0.02] border-border/40">
                          <TableCell className="font-bold text-sm tracking-tight">{student.name}</TableCell>
                          <TableCell className="text-sm font-semibold text-muted-foreground">{student.roll}</TableCell>
                          <TableCell className="text-sm font-medium text-muted-foreground">{student.dept}</TableCell>
                          <TableCell className="text-sm font-medium text-muted-foreground">{student.date}</TableCell>
                          <TableCell className="text-right">
                              <div className="flex items-center justify-end gap-2">
                                  <Button size="icon" variant="outline" className="size-8 rounded-lg border-2 hover:bg-green-50 hover:text-green-600 hover:border-green-200 text-muted-foreground transition-colors">
                                    <Check className="size-4" />
                                  </Button>
                                  <Button size="icon" variant="outline" className="size-8 rounded-lg border-2 hover:bg-red-50 hover:text-red-600 hover:border-red-200 text-muted-foreground transition-colors">
                                    <X className="size-4" />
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
