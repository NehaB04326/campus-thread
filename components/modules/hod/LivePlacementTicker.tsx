"use client"

import { useState, useEffect } from "react"
import { Sparkles, Trophy, Calendar, Loader2, ArrowRight } from "lucide-react"

interface PlacementEvent {
  id: string
  studentName: string
  rollNumber: string | null
  department: string
  company: string
  packageLpa: number
  status: string
  createdAt: string
}

interface LivePlacementTickerProps {
  refreshTrigger?: number
}

export function LivePlacementTicker({ refreshTrigger = 0 }: LivePlacementTickerProps) {
  const [placements, setPlacements] = useState<PlacementEvent[]>([])
  const [loading, setLoading] = useState(true)
  const [seenIds, setSeenIds] = useState<Set<string>>(new Set())
  const [newlyAddedId, setNewlyAddedId] = useState<string | null>(null)

  const fetchPlacements = async (isInitial = false) => {
    try {
      const res = await fetch("/api/admin/placements")
      if (res.ok) {
        const data: PlacementEvent[] = await res.json()
        
        if (!isInitial && data.length > 0) {
          // Find any ID that is in 'data' but not in 'seenIds'
          const newEvent = data.find(p => !seenIds.has(p.id))
          if (newEvent) {
            setNewlyAddedId(newEvent.id)
            // Clear the highlight after 4 seconds
            setTimeout(() => {
              setNewlyAddedId(null)
            }, 4000)
          }
        }

        // Update seen IDs
        const ids = new Set(data.map(p => p.id))
        setSeenIds(ids)
        setPlacements(data)
      }
    } catch (err) {
      console.error("Error fetching live placements:", err)
    } finally {
      setLoading(false)
    }
  }

  // Poll for placements every 4 seconds
  useEffect(() => {
    fetchPlacements(true)

    const interval = setInterval(() => {
      fetchPlacements(false)
    }, 4000)

    return () => clearInterval(interval)
  }, [])

  // Refetch when parent component updates refreshTrigger (e.g. after a form submission)
  useEffect(() => {
    if (refreshTrigger > 0) {
      fetchPlacements(false)
    }
  }, [refreshTrigger])

  const formatTime = (isoString: string) => {
    try {
      const date = new Date(isoString)
      return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    } catch {
      return "Just now"
    }
  }

  return (
    <div className="space-y-4 rounded-3xl border-2 border-border/40 bg-card/50 p-6 shadow-sm overflow-hidden">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <div className="relative flex size-2 items-center justify-center">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex size-2 rounded-full bg-red-500"></span>
          </div>
          <h3 className="text-lg font-black tracking-tight uppercase text-foreground">Live Placements Feed</h3>
        </div>
        {loading && <Loader2 className="size-4 animate-spin text-muted-foreground" />}
      </div>

      <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1">
        {placements.length > 0 ? (
          placements.map((p) => {
            const isNew = p.id === newlyAddedId
            return (
              <div 
                key={p.id} 
                className={`p-4 rounded-2xl border-2 transition-all duration-500 relative overflow-hidden group hover:scale-[1.01] ${
                  isNew 
                    ? "bg-green-500/10 border-green-500 shadow-md animate-pulse" 
                    : "bg-background border-border/40 hover:border-primary/20"
                }`}
              >
                {isNew && (
                  <div className="absolute top-2 right-2 flex items-center gap-1 bg-green-600 text-white font-black text-[9px] uppercase px-1.5 py-0.5 rounded-full">
                    <Sparkles className="size-2.5" />
                    New
                  </div>
                )}
                
                <div className="flex items-start gap-3">
                  <div className={`p-2 rounded-xl shrink-0 ${
                    p.status.toLowerCase() === "internship" 
                      ? "bg-blue-500/10 text-blue-500" 
                      : "bg-primary/10 text-primary"
                  }`}>
                    <Trophy className="size-4" />
                  </div>
                  <div className="space-y-1.5 flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="text-sm font-black truncate text-foreground">{p.studentName}</h4>
                      <span className="text-[9px] font-bold text-muted-foreground shrink-0 uppercase">
                        {formatTime(p.createdAt)}
                      </span>
                    </div>
                    <p className="text-xs font-bold text-muted-foreground leading-snug">
                      Placed at <strong className="text-foreground font-black">{p.company}</strong> ({p.department})
                    </p>
                    <div className="flex items-center justify-between pt-1">
                      <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded-md border ${
                        p.status.toLowerCase() === "internship"
                          ? "bg-blue-500/5 text-blue-600 border-blue-500/10"
                          : "bg-green-500/5 text-green-600 border-green-500/10"
                      }`}>
                        {p.status}
                      </span>
                      <span className="text-xs font-black text-primary">
                        ₹{p.packageLpa} <span className="text-[10px] opacity-75 font-semibold">LPA</span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )
          })
        ) : (
          <div className="flex flex-col items-center justify-center p-8 text-center border-2 border-dashed border-border/40 rounded-2xl bg-background/50 space-y-2">
            <Trophy className="size-8 text-muted-foreground opacity-30" />
            <p className="text-xs font-bold text-muted-foreground leading-relaxed">
              No live placement feeds yet. Active placement events will appear here in real-time.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
