import { 
  Sheet, 
  SheetContent, 
  SheetHeader, 
  SheetTitle, 
  SheetDescription 
} from "@/components/ui/sheet"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent } from "@/components/ui/card"
import { Calendar, Monitor, User, MapPin } from "lucide-react"
import { Application } from "@/lib/constants/applications"
import { ApplicationTimeline } from "./ApplicationTimeline"

interface ApplicationDrawerProps {
  application: Application | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function ApplicationDrawer({ application, open, onOpenChange }: ApplicationDrawerProps) {
  if (!application) return null

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="sm:max-w-md overflow-y-auto px-6">
        <SheetHeader className="space-y-4 px-0 border-b">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-primary/10 text-primary rounded-xl flex items-center justify-center font-black text-xl border shadow-sm grow-0 shrink-0">
              {application.companyInitials}
            </div>
            <div className="space-y-1">
              <SheetTitle className="text-xl font-black">{application.company}</SheetTitle>
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground font-medium">
                <MapPin className="size-3" />
                {application.location}
              </div>
            </div>
          </div>
          
          <div className="space-y-1">
            <h4 className="text-lg font-bold leading-none">{application.role}</h4>
            <div className="flex gap-2 pt-1">
                <Badge variant={application.type === 'Referral' ? 'secondary' : 'outline'} className="text-[10px] font-bold uppercase tracking-wider">
                    {application.type}
                </Badge>
                <Badge variant="secondary" className="text-[10px] font-bold uppercase tracking-wider bg-muted text-muted-foreground border-none">
                    {application.source}
                </Badge>
            </div>
          </div>
        </SheetHeader>

        <div className="py-8 space-y-8">
          {/* Timeline Section */}
          <div className="space-y-4">
            <h5 className="text-[11px] font-black uppercase tracking-widest text-muted-foreground ml-1">Application Timeline</h5>
            <ApplicationTimeline items={application.timeline} />
          </div>

          {/* Interview Details (If scheduled) */}
          {application.status === "Interview Scheduled" && application.interviewDetails && (
            <div className="space-y-4">
              <h5 className="text-[11px] font-black uppercase tracking-widest text-muted-foreground ml-1">Interview Details</h5>
              <Card className="border-2 border-primary/10 bg-primary/5 shadow-none p-5 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                        <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Date & Time</p>
                        <div className="flex items-center gap-2 text-xs font-bold">
                            <Calendar className="size-3.5 text-primary" />
                            {application.interviewDetails.date} @ {application.interviewDetails.time}
                        </div>
                    </div>
                    <div className="space-y-1 text-right">
                        <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Mode</p>
                        <div className="flex items-center gap-2 text-xs font-bold justify-end">
                            <Monitor className="size-3.5 text-primary" />
                            {application.interviewDetails.mode} ({application.interviewDetails.platform})
                        </div>
                    </div>
                </div>
                <div className="space-y-1">
                    <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Interviewer</p>
                    <div className="flex items-center gap-2 text-xs font-bold">
                        <User className="size-3.5 text-primary" />
                        {application.interviewDetails.interviewer}
                    </div>
                </div>
                <Button variant="outline" className="w-full text-xs font-bold h-9">
                    Add to Calendar
                </Button>
              </Card>
            </div>
          )}

          {/* User Notes */}
          <div className="space-y-4">
            <h5 className="text-[11px] font-black uppercase tracking-widest text-muted-foreground ml-1">Personal Notes</h5>
            <Textarea 
              placeholder="Add your thoughts or notes about this application here..." 
              className="resize-none min-h-[120px]"
            />
          </div>
        </div>

        <div className="pt-4 border-t sticky bottom-0 bg-background pb-6">
            <Button variant="destructive" className="w-full font-black tracking-widest uppercase text-xs h-11">
                Withdraw Application
            </Button>
        </div>
      </SheetContent>
    </Sheet>
  )
}
