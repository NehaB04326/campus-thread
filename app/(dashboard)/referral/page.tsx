"use client"

import { PageHeader } from "@/components/shared/PageHeader"
import { ComingSoon } from "@/components/shared/ComingSoon"

export default function ReferralPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader 
        title="Refer a Job" 
        description="Support your fellow students and alumni by referring them to opportunities" 
      />
      <ComingSoon 
        title="Referral Center" 
        description="A streamlined process for alumni and professionals to submit job referrals and track their impact on the community."
      />
    </div>
  )
}
