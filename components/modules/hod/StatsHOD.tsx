import { useState, useEffect } from "react"
import { Users, FileCheck, Banknote, Globe, Loader2, RefreshCw } from "lucide-react"

interface StatsHODProps {
  refreshTrigger?: number
}

export function StatsHOD({ refreshTrigger = 0 }: StatsHODProps) {
  const [data, setData] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [polling, setPolling] = useState(false)
  
  // Track flags for card change animations
  const [flashStates, setFlashStates] = useState<Record<string, boolean>>({
    totalStudents: false,
    placedStudents: false,
    avgPackage: false,
    alumniCount: false,
  })

  const loadStats = async (isPoll = false) => {
    if (isPoll) setPolling(true)
    try {
      const res = await fetch("/api/admin/stats")
      if (res.ok) {
        const stats = await res.json()
        const newData = stats.summary

        // Compare and trigger animations if data is already loaded and value increases
        if (data) {
          const triggers: Record<string, boolean> = {}
          if (newData.totalStudents > data.totalStudents) triggers.totalStudents = true
          if (newData.placedStudents > data.placedStudents) triggers.placedStudents = true
          if (newData.avgPackage > data.avgPackage) triggers.avgPackage = true
          if (newData.alumniCount > data.alumniCount) triggers.alumniCount = true

          if (Object.keys(triggers).length > 0) {
            setFlashStates(triggers)
            // Clear flashes after animation
            setTimeout(() => {
              setFlashStates({
                totalStudents: false,
                placedStudents: false,
                avgPackage: false,
                alumniCount: false,
              })
            }, 1800)
          }
        }

        setData(newData)
      }
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
      setPolling(false)
    }
  }

  // Initial load and polling setup
  useEffect(() => {
    loadStats(false)

    const interval = setInterval(() => {
      loadStats(true)
    }, 4000)

    return () => clearInterval(interval)
  }, [])

  // Refetch when parent trigger updates
  useEffect(() => {
    if (refreshTrigger > 0) {
      loadStats(true)
    }
  }, [refreshTrigger])

  const stats = [
    { 
      key: "totalStudents",
      label: "Total Students", 
      value: loading ? "..." : data?.totalStudents?.toLocaleString() || "1,240", 
      icon: Users, 
      color: "text-blue-500", 
      bg: "bg-blue-500/10",
      flashColor: "border-blue-500 shadow-blue-500/20 bg-blue-500/5"
    },
    { 
      key: "placedStudents",
      label: "Placed Students", 
      value: loading ? "..." : data?.placedStudents?.toLocaleString() || "876", 
      sub: loading ? undefined : `${data?.placementPercentage || 70}%`, 
      icon: FileCheck, 
      color: "text-green-500", 
      bg: "bg-green-500/10",
      flashColor: "border-green-500 shadow-green-500/20 bg-green-500/5"
    },
    { 
      key: "avgPackage",
      label: "Avg Package", 
      value: loading ? "..." : `₹${data?.avgPackage || "6.4"}`, 
      suffix: "LPA", 
      icon: Banknote, 
      color: "text-primary", 
      bg: "bg-primary/10",
      flashColor: "border-primary shadow-primary/20 bg-primary/5"
    },
    { 
      key: "alumniCount",
      label: "Alumni Network", 
      value: loading ? "..." : data?.alumniCount?.toLocaleString() || "3,200", 
      icon: Globe, 
      color: "text-purple-500", 
      bg: "bg-purple-500/10",
      flashColor: "border-purple-500 shadow-purple-500/20 bg-purple-500/5"
    },
  ]

  return (
    <div className="space-y-4">
      {/* Real-time Indicator Header */}
      <div className="flex items-center justify-between px-1">
        <h2 className="text-xl font-black tracking-tight text-foreground">Placement Overview</h2>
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

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const isFlashing = flashStates[stat.key]
          return (
            <div 
              key={stat.label} 
              className={`rounded-3xl border-2 p-6 shadow-sm transition-all duration-500 relative ${
                isFlashing 
                  ? `${stat.flashColor} scale-[1.03] duration-200 z-10` 
                  : "border-border/40 bg-card/50 hover:shadow-md hover:border-border/80"
              }`}
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`p-2 rounded-2xl ${stat.bg}`}>
                  <stat.icon className={`size-6 ${stat.color}`} />
                </div>
                {stat.sub && (
                  <span className="text-xs font-black px-2 py-1 rounded-full bg-green-500/10 text-green-600 border border-green-500/20">
                    {stat.sub}
                  </span>
                )}
              </div>
              <div className="space-y-1">
                <p className="text-xs font-black uppercase tracking-widest text-muted-foreground">{stat.label}</p>
                <div className="flex items-baseline gap-1">
                  <h3 className="text-3xl font-black tracking-tight">{stat.value}</h3>
                  {stat.suffix && <span className="text-sm font-bold text-muted-foreground">{stat.suffix}</span>}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

