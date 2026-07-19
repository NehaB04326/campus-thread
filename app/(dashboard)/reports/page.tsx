"use client"

import { useState, useMemo } from "react"
import { useQuery } from "@tanstack/react-query"
import { PageHeader } from "@/components/shared/PageHeader"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select"
import { 
  TrendingUp, 
  Search, 
  Download, 
  Printer, 
  DollarSign, 
  GraduationCap, 
  CheckCircle2, 
  HelpCircle,
  FileSpreadsheet,
  PieChart as PieIcon,
  BarChart3 as BarIcon,
  LineChart as LineIcon
} from "lucide-react"

// Types matching /api/admin/stats payload
interface DeptStat {
  dept: string
  total: number
  eligible: number
  placed: number
  percent: number
  avg: number
  trend: string
}

interface StatsPayload {
  summary: {
    totalStudents: number
    placedStudents: number
    placementPercentage: number
    avgPackage: number
    alumniCount: number
    companiesCount: number
    jobsCount: number
  }
  departments: DeptStat[]
}

// 5-Year mock historical trends for each department (to build the Trends line chart)
const HISTORICAL_TRENDS = [
  { year: 2022, CSE: 88, IT: 84, MECH: 62, CIVIL: 45, ECE: 78 },
  { year: 2023, CSE: 92, IT: 88, MECH: 65, CIVIL: 48, ECE: 82 },
  { year: 2024, CSE: 94, IT: 90, MECH: 68, CIVIL: 50, ECE: 85 },
  { year: 2025, CSE: 95, IT: 91, MECH: 67, CIVIL: 52, ECE: 86 },
  { year: 2026, CSE: 96, IT: 92, MECH: 69, CIVIL: 54, ECE: 88 },
]

export default function ReportsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [activeChart, setActiveChart] = useState<"line" | "bar" | "donut">("line")
  const [selectedDept, setSelectedDept] = useState("Computer Science")
  const [hoveredData, setHoveredData] = useState<{ x: number; y: number; label: string } | null>(null)

  // Fetch real-time placement stats
  const { data, isLoading } = useQuery<StatsPayload>({
    queryKey: ["adminStats"],
    queryFn: async () => {
      const res = await fetch("/api/admin/stats")
      if (!res.ok) throw new Error("Failed to load statistics")
      return res.json()
    },
    refetchInterval: 5000 // Poll every 5 seconds for real-time updates
  })

  // Filter department table based on search
  const filteredDepts = useMemo(() => {
    if (!data?.departments) return []
    return data.departments.filter(d => 
      d.dept.toLowerCase().includes(searchTerm.toLowerCase())
    )
  }, [data, searchTerm])

  // Get active statistics for the selected department
  const activeDeptStat = useMemo(() => {
    if (!data?.departments) return null
    return data.departments.find(d => d.dept === selectedDept) || data.departments[0]
  }, [data, selectedDept])

  if (isLoading || !data) {
    return (
      <div className="flex flex-col gap-6 py-10 items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary"></div>
        <p className="text-muted-foreground font-bold animate-pulse">Loading Placement Insights...</p>
      </div>
    )
  }

  const { summary, departments } = data

  const handlePrint = () => {
    window.print()
  }

  // Pure SVG Line Chart Generator
  const renderTrendsLineChart = () => {
    const width = 500
    const height = 220
    const paddingLeft = 40
    const paddingRight = 20
    const paddingTop = 20
    const paddingBottom = 30

    const graphWidth = width - paddingLeft - paddingRight
    const graphHeight = height - paddingTop - paddingBottom

    // Map 2022-2026 to X coordinates
    const getX = (index: number) => paddingLeft + (index / (HISTORICAL_TRENDS.length - 1)) * graphWidth
    // Map 0-100% to Y coordinates
    const getY = (val: number) => paddingTop + graphHeight - (val / 100) * graphHeight

    // Generate paths for departments
    const getPath = (key: "CSE" | "IT" | "MECH" | "CIVIL" | "ECE") => {
      return HISTORICAL_TRENDS.map((t, idx) => {
        const x = getX(idx)
        const y = getY(t[key])
        return `${idx === 0 ? "M" : "L"} ${x} ${y}`
      }).join(" ")
    }

    return (
      <div className="relative w-full">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-64 overflow-visible">
          {/* Y Axis Grid Lines */}
          {[0, 25, 50, 75, 100].map(val => {
            const y = getY(val)
            return (
              <g key={val}>
                <line 
                  x1={paddingLeft} 
                  y1={y} 
                  x2={width - paddingRight} 
                  y2={y} 
                  stroke="currentColor" 
                  strokeWidth="1" 
                  className="text-muted/20"
                  strokeDasharray="4 4" 
                />
                <text 
                  x={paddingLeft - 10} 
                  y={y + 3} 
                  textAnchor="end" 
                  className="text-[9px] font-black text-muted-foreground"
                >
                  {val}%
                </text>
              </g>
            )
          })}

          {/* X Axis Labels */}
          {HISTORICAL_TRENDS.map((t, idx) => {
            const x = getX(idx)
            return (
              <text 
                key={t.year} 
                x={x} 
                y={height - 10} 
                textAnchor="middle" 
                className="text-[9px] font-black text-muted-foreground"
              >
                {t.year}
              </text>
            )
          })}

          {/* Lines */}
          <path d={getPath("CSE")} fill="none" stroke="var(--primary)" strokeWidth="3" strokeLinecap="round" className="transition-all duration-300" />
          <path d={getPath("IT")} fill="none" stroke="#60a5fa" strokeWidth="2.5" strokeLinecap="round" className="transition-all duration-300" />
          <path d={getPath("MECH")} fill="none" stroke="#fb923c" strokeWidth="2" strokeLinecap="round" className="transition-all duration-300" />
          <path d={getPath("ECE")} fill="none" stroke="#a78bfa" strokeWidth="2" strokeLinecap="round" className="transition-all duration-300" />

          {/* Nodes (Circles) for hover */}
          {HISTORICAL_TRENDS.map((t, idx) => {
            const x = getX(idx)
            return (
              <g key={idx}>
                {/* CSE Circles */}
                <circle 
                  cx={x} 
                  cy={getY(t.CSE)} 
                  r="4" 
                  fill="var(--primary)" 
                  className="cursor-pointer hover:r-6 transition-all"
                  onMouseEnter={(e) => setHoveredData({ x: e.clientX, y: e.clientY - 40, label: `CSE ${t.year}: ${t.CSE}% Placed` })}
                  onMouseLeave={() => setHoveredData(null)}
                />
                {/* IT Circles */}
                <circle 
                  cx={x} 
                  cy={getY(t.IT)} 
                  r="3.5" 
                  fill="#60a5fa" 
                  className="cursor-pointer hover:r-6 transition-all"
                  onMouseEnter={(e) => setHoveredData({ x: e.clientX, y: e.clientY - 40, label: `IT ${t.year}: ${t.IT}% Placed` })}
                  onMouseLeave={() => setHoveredData(null)}
                />
              </g>
            )
          })}
        </svg>

        {/* Legend */}
        <div className="flex justify-center gap-6 pt-4 flex-wrap border-t mt-2">
          <div className="flex items-center gap-1.5">
            <div className="size-2.5 rounded-full bg-primary" />
            <span className="text-[10px] font-black text-muted-foreground uppercase">CSE</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="size-2.5 rounded-full bg-blue-400" />
            <span className="text-[10px] font-black text-muted-foreground uppercase">IT</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="size-2.5 rounded-full bg-orange-400" />
            <span className="text-[10px] font-black text-muted-foreground uppercase">MECH</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="size-2.5 rounded-full bg-purple-400" />
            <span className="text-[10px] font-black text-muted-foreground uppercase">ECE</span>
          </div>
        </div>
      </div>
    )
  }

  // Pure SVG Bar Chart Generator (Department packages)
  const renderPackageBarChart = () => {
    const width = 500
    const height = 220
    const paddingLeft = 40
    const paddingRight = 20
    const paddingTop = 20
    const paddingBottom = 40

    const graphWidth = width - paddingLeft - paddingRight
    const graphHeight = height - paddingTop - paddingBottom

    // Max LPA package in stats to calibrate height
    const maxLpa = Math.max(...departments.map(d => d.avg), 15)

    const getX = (idx: number) => paddingLeft + (idx / departments.length) * graphWidth
    const getY = (val: number) => paddingTop + graphHeight - (val / maxLpa) * graphHeight
    const barWidth = Math.max(10, (graphWidth / departments.length) * 0.6)

    return (
      <div className="relative w-full">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-64 overflow-visible">
          {/* Y Axis Grid Lines */}
          {[0, 3, 6, 9, 12, 15].map(val => {
            const y = getY(val)
            return (
              <g key={val}>
                <line 
                  x1={paddingLeft} 
                  y1={y} 
                  x2={width - paddingRight} 
                  y2={y} 
                  stroke="currentColor" 
                  strokeWidth="1" 
                  className="text-muted/20"
                  strokeDasharray="4 4" 
                />
                <text 
                  x={paddingLeft - 10} 
                  y={y + 3} 
                  textAnchor="end" 
                  className="text-[9px] font-black text-muted-foreground"
                >
                  {val} LPA
                </text>
              </g>
            )
          })}

          {/* Bars */}
          {departments.map((d, idx) => {
            const x = getX(idx) + (graphWidth / departments.length - barWidth) / 2
            const barHeight = graphHeight - (getY(d.avg) - paddingTop)
            const y = getY(d.avg)
            
            return (
              <g key={d.dept} className="group">
                <rect 
                  x={x} 
                  y={y} 
                  width={barWidth} 
                  height={Math.max(barHeight, 2)} 
                  fill="url(#barGradient)" 
                  className="rx-lg cursor-pointer transition-all duration-300 hover:opacity-80"
                  onMouseEnter={(e) => setHoveredData({ x: e.clientX, y: e.clientY - 40, label: `${d.dept}: ${d.avg} LPA Avg` })}
                  onMouseLeave={() => setHoveredData(null)}
                />
                <text 
                  x={x + barWidth / 2} 
                  y={height - 25} 
                  textAnchor="middle" 
                  className="text-[8px] font-black text-muted-foreground uppercase leading-none"
                  transform={`rotate(15, ${x + barWidth / 2}, ${height - 25})`}
                >
                  {d.dept.split(" ")[0]}
                </text>
              </g>
            )
          })}

          <defs>
            <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--primary)" />
              <stop offset="100%" stopColor="var(--primary)" stopOpacity="0.4" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    )
  }

  // Pure SVG Donut Chart Generator
  const renderDonutChart = () => {
    if (!activeDeptStat) return null
    const placed = activeDeptStat.placed
    const eligible = activeDeptStat.eligible
    const unplaced = Math.max(0, eligible - placed)

    const total = eligible || 1
    const placedPct = (placed / total) * 100
    const unplacedPct = (unplaced / total) * 100

    const radius = 60
    const strokeWidth = 14
    const circ = 2 * Math.PI * radius

    const strokeDashoffsetPlaced = circ - (placedPct / 100) * circ

    return (
      <div className="flex flex-col md:flex-row items-center justify-around gap-6 py-4">
        <div className="relative size-44 flex items-center justify-center">
          <svg className="size-full transform -rotate-90">
            {/* Background Circle */}
            <circle 
              cx="88" 
              cy="88" 
              r={radius} 
              fill="transparent" 
              stroke="currentColor" 
              className="text-muted/10" 
              strokeWidth={strokeWidth} 
            />
            {/* Placed Slice */}
            <circle 
              cx="88" 
              cy="88" 
              r={radius} 
              fill="transparent" 
              stroke="var(--primary)" 
              strokeWidth={strokeWidth} 
              strokeDasharray={circ}
              strokeDashoffset={strokeDashoffsetPlaced}
              strokeLinecap="round"
              className="transition-all duration-1000 ease-out"
            />
          </svg>
          <div className="absolute flex flex-col items-center justify-center text-center">
            <span className="text-3xl font-black italic text-foreground">{activeDeptStat.percent}%</span>
            <span className="text-[9px] font-black uppercase text-muted-foreground tracking-widest leading-none pt-1">Placed Ratio</span>
          </div>
        </div>

        <div className="space-y-3 shrink-0">
          <div className="flex items-center gap-3">
            <div className="size-3.5 rounded-full bg-primary" />
            <div className="flex flex-col">
              <span className="text-xs font-bold leading-none">Placed Students</span>
              <span className="text-sm font-black text-foreground pt-0.5">{placed} ({placedPct.toFixed(0)}%)</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="size-3.5 rounded-full bg-muted" />
            <div className="flex flex-col">
              <span className="text-xs font-bold leading-none">Unplaced Eligible</span>
              <span className="text-sm font-black text-muted-foreground pt-0.5">{unplaced} ({unplacedPct.toFixed(0)}%)</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="size-3.5 rounded-full bg-primary/10 border" />
            <div className="flex flex-col">
              <span className="text-xs font-bold leading-none">Total Eligible Batch</span>
              <span className="text-sm font-black text-foreground pt-0.5">{eligible} Students</span>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-8 pb-12 print:p-0 print:bg-white print:text-black">
      {/* 1. Header with download and print options */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 print:hidden">
        <PageHeader 
          title="Placement Analytics" 
          description="Real-time institutional metrics, placement tracking graphs, and department performances." 
        />
        <div className="flex items-center gap-3">
          <Button onClick={handlePrint} variant="outline" className="font-bold border-2 shrink-0">
            <Printer className="size-4 mr-2" /> Print Report
          </Button>
          <Button className="font-bold shrink-0">
            <Download className="size-4 mr-2" /> Export PDF
          </Button>
        </div>
      </div>

      {/* 2. Top aggregates cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <Card className="shadow-sm border-2 border-border/40 bg-card/60 relative overflow-hidden">
          <CardContent className="p-6 space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Placement Rate</span>
              <TrendingUp className="size-4 text-primary" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-black italic tracking-tight">{summary.placementPercentage}%</span>
            </div>
            <p className="text-[10px] text-muted-foreground font-bold uppercase leading-none">Target: 95% threshold</p>
          </CardContent>
        </Card>

        <Card className="shadow-sm border-2 border-border/40 bg-card/60 relative overflow-hidden">
          <CardContent className="p-6 space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Placed / Total</span>
              <GraduationCap className="size-4 text-blue-500" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-black italic tracking-tight">{summary.placedStudents}</span>
              <span className="text-sm font-bold text-muted-foreground">/ {summary.totalStudents}</span>
            </div>
            <p className="text-[10px] text-muted-foreground font-bold uppercase leading-none">Students registered</p>
          </CardContent>
        </Card>

        <Card className="shadow-sm border-2 border-border/40 bg-card/60 relative overflow-hidden">
          <CardContent className="p-6 space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Avg Package</span>
              <DollarSign className="size-4 text-green-500" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-black italic tracking-tight">{summary.avgPackage}</span>
              <span className="text-sm font-black text-green-600">LPA</span>
            </div>
            <p className="text-[10px] text-muted-foreground font-bold uppercase leading-none">Overall institutional average</p>
          </CardContent>
        </Card>

        <Card className="shadow-sm border-2 border-border/40 bg-card/60 relative overflow-hidden">
          <CardContent className="p-6 space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Partner Companies</span>
              <CheckCircle2 className="size-4 text-purple-500" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-black italic tracking-tight">{summary.companiesCount}</span>
              <span className="text-xs font-bold text-muted-foreground">active hires</span>
            </div>
            <p className="text-[10px] text-muted-foreground font-bold uppercase leading-none">Overall industry partners</p>
          </CardContent>
        </Card>
      </div>

      {/* 3. Interactive Chart Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 shadow-sm border-2 border-border/40 bg-card/50">
          <CardHeader className="flex flex-row items-center justify-between border-b pb-6 flex-wrap gap-4">
            <div className="space-y-1">
              <h3 className="text-lg font-black italic">Performance & Placement <span className="text-primary not-italic">Graphs.</span></h3>
              <p className="text-xs font-bold text-muted-foreground">Hover nodes to analyze exact data points.</p>
            </div>
            <div className="flex items-center gap-2 bg-muted p-1 rounded-2xl">
              <Button 
                onClick={() => setActiveChart("line")} 
                variant={activeChart === "line" ? "default" : "ghost"} 
                className="h-8 text-[10px] font-black uppercase tracking-wider rounded-xl px-3"
              >
                <LineIcon className="size-3 mr-1" /> Trends
              </Button>
              <Button 
                onClick={() => setActiveChart("bar")} 
                variant={activeChart === "bar" ? "default" : "ghost"} 
                className="h-8 text-[10px] font-black uppercase tracking-wider rounded-xl px-3"
              >
                <BarIcon className="size-3 mr-1" /> Packages
              </Button>
              <Button 
                onClick={() => setActiveChart("donut")} 
                variant={activeChart === "donut" ? "default" : "ghost"} 
                className="h-8 text-[10px] font-black uppercase tracking-wider rounded-xl px-3"
              >
                <PieIcon className="size-3 mr-1" /> Ratio
              </Button>
            </div>
          </CardHeader>
          <CardContent className="p-6">
            {activeChart === "line" && renderTrendsLineChart()}
            {activeChart === "bar" && renderPackageBarChart()}
            {activeChart === "donut" && (
              <div className="space-y-6">
                <div className="flex items-center justify-between flex-wrap gap-3">
                  <span className="text-xs font-black uppercase tracking-widest text-muted-foreground">Selected Department Details</span>
                  <Select value={selectedDept} onValueChange={setSelectedDept}>
                    <SelectTrigger className="w-[180px] h-9 font-bold">
                      <SelectValue placeholder="Department" />
                    </SelectTrigger>
                    <SelectContent className="font-bold">
                      {departments.map(d => (
                        <SelectItem key={d.dept} value={d.dept}>{d.dept}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                {renderDonutChart()}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Right Details Panel */}
        <Card className="lg:col-span-1 shadow-sm border-2 border-border/40 bg-card/50 flex flex-col justify-between">
          <CardHeader className="border-b pb-6">
            <h3 className="text-lg font-black italic">Real-Time <span className="text-primary not-italic">Summary.</span></h3>
            <p className="text-xs font-bold text-muted-foreground">Live statistical overview across profiles.</p>
          </CardHeader>
          <CardContent className="p-6 space-y-6 flex-1">
            <div className="space-y-4">
              <div className="flex justify-between items-center border-b pb-3">
                <span className="text-xs font-bold text-muted-foreground">Total Alumni Registered</span>
                <span className="text-sm font-black">{summary.alumniCount}</span>
              </div>
              <div className="flex justify-between items-center border-b pb-3">
                <span className="text-xs font-bold text-muted-foreground">Active Referral Job Posts</span>
                <span className="text-sm font-black">{summary.jobsCount}</span>
              </div>
              <div className="flex justify-between items-center border-b pb-3">
                <span className="text-xs font-bold text-muted-foreground">Overall Placed Ratio</span>
                <span className="text-sm font-black text-primary">{summary.placementPercentage}%</span>
              </div>
              <div className="flex justify-between items-center pb-3">
                <span className="text-xs font-bold text-muted-foreground">Avg Institutional Package</span>
                <span className="text-sm font-black text-green-600">{summary.avgPackage} LPA</span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-primary/5 border border-primary/20 space-y-3">
              <div className="flex items-center gap-2">
                <HelpCircle className="size-4 text-primary" />
                <h4 className="text-xs font-black uppercase tracking-wider">Placement Metric Guide</h4>
              </div>
              <p className="text-[11px] font-medium text-muted-foreground leading-relaxed">
                Eligible students exclude candidates who opted out for higher studies, entrepreneurship, or did not fulfill academic attendance thresholds.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 4. Detailed Department Table */}
      <Card className="shadow-sm border-2 border-border/40 bg-card/50">
        <CardHeader className="flex flex-row items-center justify-between border-b pb-6 flex-wrap gap-4">
          <div className="space-y-1">
            <h3 className="text-lg font-black italic">Department-wise Breakdown <span className="text-primary not-italic">Table.</span></h3>
            <p className="text-xs font-bold text-muted-foreground">Quantitative performance metrics per department.</p>
          </div>
          <div className="relative w-full max-w-xs">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
            <Input 
              placeholder="Search department..." 
              value={searchTerm} 
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 h-10 bg-background" 
            />
          </div>
        </CardHeader>
        <CardContent className="p-0 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-muted/40 border-b">
                  <th className="p-4 text-xs font-black uppercase tracking-wider text-muted-foreground">Department</th>
                  <th className="p-4 text-xs font-black uppercase tracking-wider text-muted-foreground">Total Batch</th>
                  <th className="p-4 text-xs font-black uppercase tracking-wider text-muted-foreground">Eligible</th>
                  <th className="p-4 text-xs font-black uppercase tracking-wider text-muted-foreground">Placed</th>
                  <th className="p-4 text-xs font-black uppercase tracking-wider text-muted-foreground">Placement Rate</th>
                  <th className="p-4 text-xs font-black uppercase tracking-wider text-muted-foreground">Average LPA</th>
                  <th className="p-4 text-xs font-black uppercase tracking-wider text-muted-foreground text-right">Trend</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/40">
                {filteredDepts.map(d => (
                  <tr key={d.dept} className="hover:bg-muted/20 transition-colors">
                    <td className="p-4 text-sm font-black text-foreground">{d.dept}</td>
                    <td className="p-4 text-sm font-bold text-muted-foreground">{d.total}</td>
                    <td className="p-4 text-sm font-bold text-muted-foreground">{d.eligible}</td>
                    <td className="p-4 text-sm font-black text-foreground">{d.placed}</td>
                    <td className="p-4 text-sm font-black text-primary">{d.percent}%</td>
                    <td className="p-4 text-sm font-black text-green-600">{d.avg} LPA</td>
                    <td className="p-4 text-sm font-bold text-right uppercase">
                      <span className={`text-[10px] px-2 py-0.5 rounded-full font-black tracking-widest ${
                        d.trend === 'up' ? 'bg-green-500/10 text-green-600' :
                        d.trend === 'down' ? 'bg-destructive/10 text-destructive' : 'bg-yellow-500/10 text-yellow-600'
                      }`}>
                        {d.trend}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Hover tooltip for custom SVG charts */}
      {hoveredData && (
        <div 
          className="absolute z-50 pointer-events-none p-3 rounded-2xl bg-popover/90 text-popover-foreground border shadow-xl text-xs font-bold"
          style={{ left: hoveredData.x - 40, top: hoveredData.y }}
        >
          {hoveredData.label}
        </div>
      )}
    </div>
  )
}
