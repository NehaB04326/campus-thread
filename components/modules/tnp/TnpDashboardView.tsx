"use client"

import { useState, useEffect } from "react"
import { PlacementFunnel } from "@/components/modules/tnp/PlacementFunnel"
import { VerificationTable } from "@/components/modules/tnp/VerificationTable"
import { DriveTable } from "@/components/modules/tnp/DriveTable"
import { QuickActions } from "@/components/modules/tnp/QuickActions"
import { PlacementBroadcastConsole } from "@/components/modules/hod/PlacementBroadcastConsole"
import { LivePlacementTicker } from "@/components/modules/hod/LivePlacementTicker"

import { 
    Users, 
    Building2, 
    FileCheck, 
    Banknote, 
    ShieldAlert,
    PieChart,
    CalendarClock,
    RefreshCw
} from "lucide-react"

export function TnpDashboardView() {
  const [data, setData] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [polling, setPolling] = useState(false)
  const [refreshTrigger, setRefreshTrigger] = useState(0)

  const loadStats = async (isPoll = false) => {
    if (isPoll) setPolling(true)
    try {
      const res = await fetch("/api/admin/stats")
      if (res.ok) {
        const stats = await res.json()
        setData(stats)
      }
    } catch (err) {
      console.error("Error loading stats for TnP:", err)
    } finally {
      setLoading(false)
      setPolling(false)
    }
  }

  useEffect(() => {
    loadStats()

    const interval = setInterval(() => {
      loadStats(true)
    }, 4000)

    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    if (refreshTrigger > 0) {
      loadStats(true)
    }
  }, [refreshTrigger])

  const handleBroadcastSuccess = () => {
    setRefreshTrigger((prev) => prev + 1)
  }

  // Fallbacks for data loading
  const statsSummary = data?.summary || {
    totalStudents: 1240,
    placedStudents: 876,
    companiesCount: 48,
    avgPackage: 6.4,
  }

  // Calculate dynamic department percentages from database if available
  const departmentsList = data?.departments || [
    { dept: "CSE", percent: 78, color: "bg-primary" },
    { dept: "IT", percent: 65, color: "bg-blue-400" },
    { dept: "Mechanical", percent: 42, color: "bg-orange-400" },
    { dept: "Civil", percent: 38, color: "bg-red-400" }
  ]

  // Map to shorter department names for the mini table
  const deptMapping: Record<string, string> = {
    "Computer Science": "CSE",
    "Information Tech": "IT",
    "Mechanical": "Mech",
    "Civil Eng.": "Civil",
    "Electronics": "ECE",
    "Electrical": "EE"
  }

  const normalizedDepts = data?.departments 
    ? data.departments.map((d: any) => ({
        dept: deptMapping[d.dept] || d.dept,
        hit: d.percent,
        color: d.dept.includes("Computer") 
          ? "bg-primary" 
          : d.dept.includes("Information") 
          ? "bg-blue-400" 
          : d.dept.includes("Mechanical")
          ? "bg-orange-400"
          : "bg-red-400"
      })).slice(0, 4)
    : [
        { dept: "CSE", hit: 78, color: "bg-primary" },
        { dept: "IT", hit: 65, color: "bg-blue-400" },
        { dept: "Mechanical", hit: 42, color: "bg-orange-400" },
        { dept: "Civil", hit: 38, color: "bg-red-400" }
      ]

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
      
      {/* Real-time Indicator Subheader */}
      <div className="flex items-center justify-between px-1">
        <h2 className="text-xl font-black tracking-tight text-foreground">T&P Overview</h2>
        <div className="flex items-center gap-2 bg-green-500/5 border border-green-500/10 px-3 py-1 rounded-full">
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex size-2 rounded-full bg-green-500"></span>
          </span>
          <span className="text-[10px] font-black uppercase text-green-600 tracking-wider flex items-center gap-1">
            Real-time Connected
            {polling && <RefreshCw className="size-2.5 animate-spin" />}
          </span>
        </div>
      </div>

      {/* 1. TOP STATS BAR (5 smaller cards) */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          <div className="rounded-2xl border-2 border-border/40 bg-card/50 p-4 shadow-sm flex flex-col gap-2">
              <div className="flex items-center gap-2 text-muted-foreground">
                  <Users className="size-4" />
                  <span className="text-[10px] font-bold uppercase tracking-widest">Total Students</span>
              </div>
              <span className="text-2xl font-black text-foreground">
                {loading ? "..." : statsSummary.totalStudents}
              </span>
          </div>
          <div className="rounded-2xl border-2 border-border/40 bg-card/50 p-4 shadow-sm flex flex-col gap-2">
              <div className="flex items-center gap-2 text-muted-foreground">
                  <Building2 className="size-4" />
                  <span className="text-[10px] font-bold uppercase tracking-widest">Companies Reg.</span>
              </div>
              <span className="text-2xl font-black text-foreground">
                {loading ? "..." : statsSummary.companiesCount}
              </span>
          </div>
          <div className="rounded-2xl border-2 border-border/40 bg-card/50 p-4 shadow-sm flex flex-col gap-2">
              <div className="flex items-center gap-2 text-muted-foreground">
                  <FileCheck className="size-4" />
                  <span className="text-[10px] font-bold uppercase tracking-widest">Offers Made</span>
              </div>
              <span className="text-2xl font-black text-foreground">
                {loading ? "..." : statsSummary.placedStudents}
              </span>
          </div>
          <div className="rounded-2xl border-2 border-border/40 bg-card/50 p-4 shadow-sm flex flex-col gap-2">
              <div className="flex items-center gap-2 text-muted-foreground">
                  <Banknote className="size-4" />
                  <span className="text-[10px] font-bold uppercase tracking-widest">Avg Package</span>
              </div>
              <span className="text-2xl font-black text-primary">
                ₹{loading ? "..." : statsSummary.avgPackage} <span className="text-sm">LPA</span>
              </span>
          </div>
          <div className="rounded-2xl border-2 border-red-500/20 bg-red-50/50 p-4 shadow-sm dark:bg-red-950/20 flex flex-col gap-2 relative overflow-hidden">
              <div className="flex items-center gap-2 text-red-600 dark:text-red-400">
                  <ShieldAlert className="size-4" />
                  <span className="text-[10px] font-bold uppercase tracking-widest">Pending Verif.</span>
              </div>
              <span className="text-2xl font-black text-red-600 dark:text-red-400">12 <span className="text-sm font-semibold opacity-80">(Requires Action)</span></span>
              <div className="absolute right-0 top-0 bottom-0 w-2 bg-red-500" />
          </div>
      </div>

      {/* 2. THREE COLUMN LAYOUT (65% / 35%) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* LEFT + CENTER (65%) */}
          <div className="lg:col-span-2 space-y-8">
              {/* Broadcast Console - Allows TnP Cell to broadcast live placements */}
              <PlacementBroadcastConsole onBroadcastSuccess={handleBroadcastSuccess} />

              <PlacementFunnel />
              <VerificationTable />
              <DriveTable />
          </div>

          {/* RIGHT (35%) */}
          <div className="lg:col-span-1 space-y-8">
              {/* Live Placement feed ticker */}
              <LivePlacementTicker refreshTrigger={refreshTrigger} />
              
              {/* Dept-wise Placement */}
              <div className="space-y-4 rounded-3xl border-2 border-border/40 bg-card/50 p-6 shadow-sm">
                  <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                          <div className="p-1.5 bg-primary/10 rounded-lg">
                              <PieChart className="size-4 text-primary" />
                          </div>
                          <h3 className="text-lg font-black tracking-tight">Dept Placement</h3>
                      </div>
                      <span className="text-[10px] font-bold uppercase text-muted-foreground tracking-widest">% Hit</span>
                  </div>
                  <div className="space-y-3">
                      {normalizedDepts.map((d: any) => (
                          <div key={d.dept} className="flex items-center justify-between">
                              <span className="font-bold text-sm">{d.dept}</span>
                              <div className="flex items-center gap-2 w-32">
                                  <div className="flex-1 h-3 bg-muted/50 rounded-full overflow-hidden">
                                      <div className={`h-full ${d.color} rounded-full`} style={{ width: `${d.hit}%` }} />
                                  </div>
                                  <span className="text-xs font-black w-8 text-right">{d.hit}%</span>
                              </div>
                          </div>
                      ))}
                  </div>
              </div>

              {/* Upcoming Deadlines */}
              <div className="space-y-4 rounded-3xl border-2 border-border/40 bg-card/50 p-6 shadow-sm">
                  <div className="flex items-center gap-2 mb-4">
                      <div className="p-1.5 bg-red-500/10 rounded-lg">
                          <CalendarClock className="size-4 text-red-500" />
                      </div>
                      <h3 className="text-lg font-black tracking-tight">Upcoming Deadlines</h3>
                  </div>
                  <div className="space-y-3 relative before:absolute before:inset-0 before:ml-2 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-muted before:to-transparent">
                      <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                          <div className="flex items-center justify-center size-4 rounded-full border-2 border-white bg-red-500 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:fill-white md:group-even:translate-x-1/2" />
                          <div className="w-[calc(100%-2rem)] md:w-[calc(50%-1.5rem)] p-3 rounded-xl border border-border/50 bg-background shadow-sm ml-2 md:ml-0 md:group-odd:mr-2">
                              <div className="flex items-center justify-between mb-1">
                                  <time className="text-[10px] font-bold text-red-500 uppercase tracking-widest">Apr 14</time>
                              </div>
                              <div className="text-sm font-bold text-foreground">Wipro Resume Submission</div>
                          </div>
                      </div>
                      <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                          <div className="flex items-center justify-center size-4 rounded-full border-2 border-white bg-orange-500 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:fill-white md:group-even:translate-x-1/2" />
                          <div className="w-[calc(100%-2rem)] md:w-[calc(50%-1.5rem)] p-3 rounded-xl border border-border/50 bg-background shadow-sm ml-2 md:ml-0 md:group-odd:mr-2">
                              <div className="flex items-center justify-between mb-1">
                                  <time className="text-[10px] font-bold text-orange-500 uppercase tracking-widest">Apr 16</time>
                              </div>
                              <div className="text-sm font-bold text-foreground">Infosys Registration Closes</div>
                          </div>
                      </div>
                      <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                          <div className="flex items-center justify-center size-4 rounded-full border-2 border-white bg-primary shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:fill-white md:group-even:translate-x-1/2" />
                          <div className="w-[calc(100%-2rem)] md:w-[calc(50%-1.5rem)] p-3 rounded-xl border border-border/50 bg-background shadow-sm ml-2 md:ml-0 md:group-odd:mr-2">
                              <div className="flex items-center justify-between mb-1">
                                  <time className="text-[10px] font-bold text-primary uppercase tracking-widest">Apr 20</time>
                              </div>
                              <div className="text-sm font-bold text-foreground">TCS NQT Deadline</div>
                          </div>
                      </div>
                  </div>
              </div>

              {/* Quick Actions */}
              <QuickActions />

          </div>
      </div>
    </div>
  )
}

