"use client"

import { PageHeader } from "@/components/shared/PageHeader"
import { ComingSoon } from "@/components/shared/ComingSoon"

export default function TrackerPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader 
        title="Placement Tracker" 
        description="Comprehensive monitoring of institutional placement performance" 
      />
      <ComingSoon 
        title="Placement Analytics" 
        description="A powerful tracking system for TnP cells to monitor recruitment cycles, student selections, and package trends."
      />
    </div>
  )
}
