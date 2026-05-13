"use client"

import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { 
    Video, 
    MoreVertical, 
    Paperclip, 
    SendHorizontal, 
    User, 
    GraduationCap, 
    Search,
    Smile
} from "lucide-react"

const MESSAGES = [
  { sender: "Priya Sharma", text: "Hey! I reviewed the latest version of your resume.", isMe: false, time: "10:15 AM" },
  { sender: "Me", text: "Thanks Priya! Any specific areas I should focus on?", isMe: true, time: "10:20 AM" },
  { sender: "Priya Sharma", text: "The resume looks good, just tweak the projects section. Highlight the scalability part.", isMe: false, time: "10:22 AM" },
  { sender: "Priya Sharma", text: "Also, add the link to your Cloud project demo if possible.", isMe: false, time: "10:23 AM" },
  { sender: "Me", text: "Got it. I'll add the GitHub link and the live demo URL right away.", isMe: true, time: "10:25 AM" },
  { sender: "Me", text: "Do you think I should apply for the SDE role at Razorpay next week?", isMe: true, time: "10:26 AM" },
  { sender: "Priya Sharma", text: "Absolutely. I can refer you once you update the resume!", isMe: false, time: "10:30 AM" },
]

export function ChatWindow() {
  return (
    <div className="flex-1 flex flex-col bg-background/50 h-full overflow-hidden">
      {/* Header */}
      <header className="h-16 shrink-0 flex items-center justify-between px-6 border-b-2 border-border/40 bg-card z-10">
        <div className="flex items-center gap-4">
            <Avatar className="size-10 rounded-xl border-2 border-border/40 shadow-sm">
                <AvatarFallback className="bg-primary/10 text-primary font-black">PS</AvatarFallback>
            </Avatar>
            <div>
                <div className="flex items-center gap-2">
                    <h3 className="font-black text-sm tracking-tight text-foreground leading-tight">Priya Sharma</h3>
                    <Badge className="bg-primary/10 text-primary border-none text-[8px] font-black uppercase px-2 h-4 rounded-full">Alumni</Badge>
                </div>
                <div className="flex items-center gap-1.5 pt-0.5">
                    <Badge variant="outline" className="text-[8px] font-bold border-green-500/30 text-green-600 bg-green-500/5 px-2 h-4 uppercase">Mentor</Badge>
                    <span className="text-[10px] font-bold text-muted-foreground opacity-60">Connected since 2023</span>
                </div>
            </div>
        </div>
        <div className="flex items-center gap-1">
            <Button variant="ghost" size="icon" className="size-9 rounded-xl text-muted-foreground hover:text-primary">
                <Video className="size-5" />
            </Button>
            <Button variant="ghost" size="icon" className="size-9 rounded-xl text-muted-foreground hover:text-primary">
                <Search className="size-5" />
            </Button>
            <Button variant="ghost" size="icon" className="size-9 rounded-xl text-muted-foreground hover:text-primary">
                <MoreVertical className="size-5" />
            </Button>
        </div>
      </header>

      {/* Message Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {MESSAGES.map((msg, i) => (
          <div key={i} className={`flex ${msg.isMe ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[70%] space-y-1 ${msg.isMe ? 'items-end' : 'items-start'}`}>
              <div className={`
                p-4 rounded-2xl text-sm font-medium leading-relaxed shadow-sm
                ${msg.isMe 
                    ? 'bg-primary text-white rounded-tr-none' 
                    : 'bg-card border-2 border-border/40 text-foreground rounded-tl-none'}
              `}>
                {msg.text}
              </div>
              <p className={`text-[10px] font-black uppercase tracking-widest text-muted-foreground opacity-50 px-1`}>
                {msg.time}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Input Bar */}
      <div className="p-6 shrink-0 border-t-2 border-border/40 bg-card/10 backdrop-blur-md">
        <div className="max-w-4xl mx-auto flex items-end gap-3">
            <div className="flex gap-1 pb-1">
                <Button variant="ghost" size="icon" className="size-9 rounded-xl text-muted-foreground hover:text-primary hover:bg-primary/10">
                    <Paperclip className="size-5" />
                </Button>
                <Button variant="ghost" size="icon" className="size-9 rounded-xl text-muted-foreground hover:text-primary hover:bg-primary/10">
                    <Smile className="size-5" />
                </Button>
            </div>
            
            <div className="flex-1 relative">
                <textarea 
                    className="w-full max-h-32 min-h-[44px] h-[44px] p-3 rounded-2xl border-2 border-border/40 bg-card/40 font-bold text-sm focus:outline-none focus:border-primary/40 focus:ring-4 focus:ring-primary/10 transition-all resize-none overflow-hidden"
                    placeholder="Type your message..."
                />
            </div>

            <Button className="size-11 rounded-2xl font-black shadow-lg shadow-primary/20 bg-primary hover:scale-[1.02] active:scale-95 transition-all mb-0.5">
                <SendHorizontal className="size-5 text-white" />
            </Button>
        </div>
      </div>
    </div>
  )
}
