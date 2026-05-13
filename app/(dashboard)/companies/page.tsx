"use client"

import { PageHeader } from "@/components/shared/PageHeader"
import { ComingSoon } from "@/components/shared/ComingSoon"

export default function CompaniesPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader 
        title="Companies" 
        description="Manage partner companies and recruitment relationships" 
      />
      <ComingSoon 
        title="Company Partner Registry" 
        description="A list of active recruiting partners and potential leads for institutional placement opportunities."
      />
    </div>
  )
}
