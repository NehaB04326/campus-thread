"use client"

import { PageHeader } from "@/components/shared/PageHeader"
import { ComingSoon } from "@/components/shared/ComingSoon"

export default function ReportsPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader 
        title="Reports" 
        description="Generate and export detailed institutional networking reports" 
      />
      <ComingSoon 
        title="Reporting Engine" 
        description="An advanced reporting tool to visualize placement statistics, engagement metrics, and alumni growth trends."
      />
    </div>
  )
}
