"use client"

import { PageHeader } from "@/components/shared/PageHeader"
import { ComingSoon } from "@/components/shared/ComingSoon"

export default function MenteesPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader 
        title="Mentees" 
        description="Manage your ongoing mentorship sessions and mentee progress" 
      />
      <ComingSoon 
        title="Mentee Management" 
        description="A dedicated space for mentors to track sessions, provide feedback, and support the growth of their mentees."
      />
    </div>
  )
}
