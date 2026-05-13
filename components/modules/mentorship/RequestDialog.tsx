"use client"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Mentor } from "@/lib/constants/mentorship"
import { MessageSquareQuote, Send } from "lucide-react"

interface RequestDialogProps {
  mentor: Mentor | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (data: any) => void;
}

export function RequestDialog({ mentor, open, onOpenChange, onSubmit }: RequestDialogProps) {
  if (!mentor) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[450px] p-0 overflow-hidden border-none shadow-2xl rounded-3xl">
        <div className="bg-primary/5 p-8 pb-4">
            <DialogHeader className="space-y-3">
                <DialogTitle className="text-2xl font-black italic">
                    Request <span className="text-primary not-italic">Mentorship.</span>
                </DialogTitle>
                <DialogDescription className="font-medium text-muted-foreground/80">
                    Reach out to <span className="font-bold text-foreground">{mentor.name}</span> for professional guidance and support.
                </DialogDescription>
            </DialogHeader>
        </div>

        <div className="p-8 pt-4 space-y-6">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground ml-1">Mentorship Type</Label>
              <Select defaultValue="Career Guidance">
                <SelectTrigger className="h-12 border-2 focus:ring-primary/20 font-bold">
                  <SelectValue placeholder="What do you need help with?" />
                </SelectTrigger>
                <SelectContent className="font-bold">
                  <SelectItem value="Career Guidance">Career Guidance</SelectItem>
                  <SelectItem value="Resume Review">Resume Review</SelectItem>
                  <SelectItem value="Interview Prep">Interview Prep</SelectItem>
                  <SelectItem value="Technical Skills">Technical Skills</SelectItem>
                  <SelectItem value="General">General Inquiry</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground ml-1">Your detailed query</Label>
              <div className="relative">
                <MessageSquareQuote className="absolute left-4 top-4 size-5 text-primary opacity-20" />
                <Textarea
                  placeholder="Tell Arjun what you'd like to learn or discuss... Be specific for better responses."
                  className="min-h-[140px] pl-12 rounded-2xl border-2 focus-visible:border-primary p-4 text-sm font-medium resize-none shadow-inner bg-muted/5 p-4"
                  required
                />
              </div>
            </div>
          </div>
          
          <div className="bg-muted/30 p-4 rounded-2xl border-2 border-dashed border-muted-foreground/10">
            <p className="text-[10px] font-bold text-muted-foreground text-center">
                Your request will be sent to {mentor.name.split(' ')[0]}. They typically respond in <span className="text-primary">{mentor.avgResponseTime}</span>.
            </p>
          </div>
        </div>

        <DialogFooter className="p-8 pt-0 flex gap-3">
          <Button variant="ghost" onClick={() => onOpenChange(false)} className="grow h-12 font-bold rounded-2xl">
            Cancel
          </Button>
          <Button onClick={() => onSubmit({})} className="grow-0 px-8 h-12 font-black uppercase tracking-widest text-xs gap-3 rounded-2xl">
            Send Request
            <Send className="size-4" />
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
