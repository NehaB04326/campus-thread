"use client"

import { PageHeader } from "@/components/shared/PageHeader"
import { ComingSoon } from "@/components/shared/ComingSoon"

export default function StudentsPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader 
        title="Students" 
        description="Access and manage the institutional student directory" 
      />
      <ComingSoon 
        title="Student Registry" 
        description="A comprehensive student database for TnP cells and HODs to manage academic records and placement eligibility."
      />
    </div>
  )
}
