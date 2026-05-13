"use client"

import { PageHeader } from "@/components/shared/PageHeader"
import { ComingSoon } from "@/components/shared/ComingSoon"

export default function SettingsPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader 
        title="Settings" 
        description="Configure your account preferences and notification settings" 
      />
      <ComingSoon 
        title="Preferences" 
        description="Personalize your experience with detailed privacy controls, notification toggles, and theme settings."
      />
    </div>
  )
}
