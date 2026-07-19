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
import { ArrowUp, ArrowDown, ArrowUpDown, Loader2 } from "lucide-react"

const DEFAULT_DEPT_DATA = [
  { dept: "Computer Science", total: 420, eligible: 380, placed: 365, percent: 96, avg: 12.4, trend: "up" },
  { dept: "Information Tech", total: 180, eligible: 165, placed: 152, percent: 92, avg: 10.2, trend: "up" },
  { dept: "Mechanical", total: 240, eligible: 210, placed: 145, percent: 69, avg: 6.5, trend: "down" },
  { dept: "Civil Eng.", total: 120, eligible: 95, placed: 52, percent: 54, avg: 5.8, trend: "stable" },
  { dept: "Electronics", total: 160, eligible: 145, placed: 128, percent: 88, avg: 8.9, trend: "up" },
  { dept: "Electrical", total: 120, eligible: 105, placed: 82, percent: 78, avg: 7.2, trend: "down" },
]

interface DeptPerformanceTableProps {
  refreshTrigger?: number
}

export function DeptPerformanceTable({ refreshTrigger = 0 }: DeptPerformanceTableProps) {
  const [departments, setDepartments] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  const loadStats = async () => {
    try {
      const res = await fetch("/api/admin/stats")
      if (res.ok) {
        const stats = await res.json()
        setDepartments(stats.departments || DEFAULT_DEPT_DATA)
      } else {
        setDepartments(DEFAULT_DEPT_DATA)
      }
    } catch (err) {
      console.error(err)
      setDepartments(DEFAULT_DEPT_DATA)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadStats()

    const interval = setInterval(() => {
      loadStats()
    }, 4000)

    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    if (refreshTrigger > 0) {
      loadStats()
    }
  }, [refreshTrigger])

  const displayData = loading ? DEFAULT_DEPT_DATA : departments

  return (
    <div className="space-y-4 rounded-3xl border-2 border-border/40 bg-card/50 p-6 shadow-sm overflow-hidden relative">
      <div className="flex items-center justify-between mb-2">
          <h3 className="text-xl font-black tracking-tight">Department Performance</h3>
          <div className="flex items-center gap-2">
            {loading && <Loader2 className="size-4 animate-spin text-muted-foreground" />}
            <Badge variant="outline" className="font-bold border-2 rounded-lg">2023-24 Session</Badge>
          </div>
      </div>

      <div className="rounded-2xl border-2 border-border/40 overflow-hidden">
          <Table>
              <TableHeader className="bg-muted/30">
                  <TableRow className="hover:bg-transparent border-b-2">
                      <TableHead className="font-black text-[10px] uppercase tracking-widest h-12">Dept</TableHead>
                      <TableHead className="font-black text-[10px] uppercase tracking-widest h-12 text-center">Students</TableHead>
                      <TableHead className="font-black text-[10px] uppercase tracking-widest h-12 text-center">Eligible</TableHead>
                      <TableHead className="font-black text-[10px] uppercase tracking-widest h-12 text-center">Placed</TableHead>
                      <TableHead className="font-black text-[10px] uppercase tracking-widest h-12 text-center cursor-pointer group">
                          Placement % <ArrowUpDown className="inline size-3 ml-1 opacity-0 group-hover:opacity-100" />
                      </TableHead>
                      <TableHead className="font-black text-[10px] uppercase tracking-widest h-12 text-center cursor-pointer group">
                          Avg Package <ArrowUpDown className="inline size-3 ml-1 opacity-0 group-hover:opacity-100" />
                      </TableHead>
                      <TableHead className="font-black text-[10px] uppercase tracking-widest h-12 text-right">Trend</TableHead>
                  </TableRow>
              </TableHeader>
              <TableBody>
                  {displayData.map((d) => (
                      <TableRow key={d.dept} className="hover:bg-primary/[0.02] border-border/40">
                          <TableCell className="font-bold text-sm">{d.dept}</TableCell>
                          <TableCell className="text-center text-sm font-semibold">{d.total}</TableCell>
                          <TableCell className="text-center text-sm font-semibold text-muted-foreground">{d.eligible}</TableCell>
                          <TableCell className="text-center text-sm font-semibold text-muted-foreground">{d.placed}</TableCell>
                          <TableCell className="text-center">
                              <div className="flex flex-col items-center gap-1">
                                  <span className="font-black text-sm">{d.percent}%</span>
                                  <div className="w-16 h-1 bg-muted rounded-full overflow-hidden">
                                      <div className={`h-full ${d.percent > 80 ? 'bg-green-500' : d.percent > 60 ? 'bg-blue-500' : 'bg-orange-500'} rounded-full`} style={{ width: `${d.percent}%` }} />
                                  </div>
                              </div>
                          </TableCell>
                          <TableCell className="text-center text-sm font-black text-primary">₹{d.avg} <span className="text-[10px] opacity-70">LPA</span></TableCell>
                          <TableCell className="text-right">
                              <div className="flex items-center justify-end gap-2">
                                  {/* Mini Sparkline Simulation */}
                                  <svg className="w-12 h-6 overflow-visible" viewBox="0 0 40 20">
                                      <path 
                                          d={d.trend === 'up' ? "M0 15 L10 12 L20 18 L30 5 L40 2" : d.trend === 'down' ? "M0 2 L10 15 L20 8 L30 18 L40 18" : "M0 10 L10 8 L20 12 L30 10 L40 10"} 
                                          fill="none" 
                                          stroke={d.trend === 'up' ? "#22c55e" : d.trend === 'down' ? "#ef4444" : "#64748b"} 
                                          strokeWidth="2.5" 
                                          strokeLinecap="round"
                                          strokeLinejoin="round"
                                      />
                                  </svg>
                                  {d.trend === 'up' ? <ArrowUp className="size-3 text-green-500" /> : d.trend === 'down' ? <ArrowDown className="size-3 text-red-500" /> : null}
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
