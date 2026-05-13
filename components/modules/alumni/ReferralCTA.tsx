"use client"

import { Button } from "@/components/ui/button"
import { Briefcase, ArrowRight } from "lucide-react"

export function ReferralCTA() {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-primary p-6 text-primary-foreground shadow-xl shadow-primary/20 xl:p-8">
      {/* Background decorations */}
      <div className="absolute -right-10 -top-10 size-40 rounded-full bg-primary/10 blur-3xl" />
      <div className="absolute -bottom-10 left-10 size-32 rounded-full bg-black/10 blur-2xl" />
      
      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-3 max-w-lg">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-card/20 rounded-xl backdrop-blur-sm">
                <Briefcase className="size-5" />
            </div>
            <h3 className="text-xl font-black tracking-tight">Post a Referral</h3>
          </div>
          <p className="font-medium text-primary-foreground/90 leading-relaxed">
            Know someone hiring? Refer opportunities directly to students and help them launch their careers.
          </p>
        </div>
        <Button 
          size="lg" 
          className="bg-card text-foreground hover:bg-card/90 hover:scale-105 transition-all font-black rounded-xl h-12 px-6 shrink-0"
        >
          Post Job Referral
          <ArrowRight className="ml-2 size-4" />
        </Button>
      </div>
    </div>
  )
}
