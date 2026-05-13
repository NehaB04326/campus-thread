"use client"

import { Button } from "@/components/ui/button"
import { Building2, CalendarPlus, BellRing, Download } from "lucide-react"

export function QuickActions() {
  return (
    <div className="space-y-4 rounded-3xl border-2 border-border/40 bg-card/50 p-6 shadow-sm">
      <div className="flex items-center gap-2 mb-2">
          <div className="p-1.5 bg-primary/10 rounded-lg">
              <Building2 className="size-4 text-primary" />
          </div>
          <h3 className="text-lg font-black tracking-tight">Quick Actions</h3>
      </div>
      
      <div className="flex flex-col gap-3">
          <Button className="w-full justify-start font-bold rounded-xl h-11 border-2 border-transparent shadow-sm">
              <Building2 className="mr-3 size-4" />
              Add Company
          </Button>
          <Button variant="secondary" className="w-full justify-start font-bold rounded-xl h-11 bg-muted/50 hover:bg-muted border border-border/50">
              <CalendarPlus className="mr-3 size-4 text-primary" />
              Schedule Drive
          </Button>
          <Button variant="secondary" className="w-full justify-start font-bold rounded-xl h-11 bg-muted/50 hover:bg-muted border border-border/50">
              <BellRing className="mr-3 size-4 text-orange-500" />
              Send Bulk Notification
          </Button>
      </div>

      <div className="pt-2 mt-2 border-t-2 border-dashed border-border/50">
          <Button variant="ghost" className="w-full justify-center font-bold rounded-xl h-11 text-muted-foreground hover:text-foreground">
              <Download className="mr-2 size-4" />
              Export Report
          </Button>
      </div>
    </div>
  )
}
