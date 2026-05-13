"use client"

import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Search, Filter } from "lucide-react"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

const CONVERSATIONS = [
  { id: 1, name: "Priya Sharma", role: "Alumni", lastMsg: "The resume looks good, just tweak the projects section.", time: "10m", unread: 2, batch: "2021", type: "mentorship" },
  { id: 2, name: "Ankit Kumar", role: "Student", lastMsg: "When is the next TnP drive scheduled?", time: "2h", unread: 0, batch: "2024", type: "system" },
  { id: 3, name: "Dr. Arpan Das", role: "TnP Cell", lastMsg: "Please verify your placement documents by EOD.", time: "5h", unread: 1, type: "referrals" },
  { id: 4, name: "Sneha Kapoor", role: "Alumni", lastMsg: "Sent the referral for Swiggy! Good luck.", time: "Yesterday", unread: 0, batch: "2020", type: "referrals" },
  { id: 5, name: "Alok Verma", role: "Alumni", lastMsg: "Can we connect for a quick 1:1 tomorrow?", time: "2d", unread: 0, batch: "2019", type: "mentorship" },
  { id: 6, name: "Rahul Das", role: "Alumni", lastMsg: "Happy to help with your backend prep.", time: "4d", unread: 0, batch: "2018", type: "mentorship" },
]

export function ConversationList() {
  return (
    <div className="w-[320px] flex flex-col border-r-2 border-border/40 bg-muted/20 h-full overflow-hidden">
      {/* Search Header */}
      <div className="p-4 space-y-4">
        <h2 className="text-xl font-black tracking-tight">Messages</h2>
        <div className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
            <Input className="h-10 pl-10 rounded-xl border-2 border-border/40 bg-background/50 font-bold" placeholder="Search chats..." />
        </div>
      </div>

      {/* Tabs */}
      <div className="px-4 pb-4">
        <Tabs defaultValue="all" className="w-full">
            <TabsList className="bg-muted/50 p-1 h-10 rounded-xl border-2 border-border/40 gap-1 w-full">
                <TabsTrigger value="all" className="rounded-lg text-xs font-bold flex-1 data-[state=active]:bg-background">All</TabsTrigger>
                <TabsTrigger value="mentorship" className="rounded-lg text-xs font-bold flex-1 data-[state=active]:bg-background">Mentorship</TabsTrigger>
                <TabsTrigger value="referrals" className="rounded-lg text-xs font-bold flex-1 data-[state=active]:bg-background">Referrals</TabsTrigger>
            </TabsList>
        </Tabs>
      </div>

      {/* List Container */}
      <div className="flex-1 overflow-y-auto">
        <div className="space-y-px">
          {CONVERSATIONS.map((chat) => (
            <div 
                key={chat.id} 
                className="group relative flex items-center gap-4 p-4 hover:bg-primary/[0.03] transition-colors cursor-pointer border-l-4 border-transparent hover:border-primary active:bg-primary/[0.05]"
            >
              <div className="relative text-wrap">
                  <Avatar className="size-12 rounded-2xl border-2 border-background shadow-sm">
                    <AvatarFallback className="bg-primary/10 text-primary font-black">{chat.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="absolute -bottom-1 -right-1 size-4 bg-green-500 border-2 border-background rounded-full" />
              </div>

              <div className="flex-1 min-w-0 space-y-1">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 overflow-hidden">
                        <h4 className="font-black text-sm truncate">{chat.name}</h4>
                        <Badge variant="outline" className="text-[9px] font-bold uppercase px-1 h-4 border-primary/20 text-primary shrink-0">
                            {chat.role}
                        </Badge>
                    </div>
                    <span className="text-[10px] font-bold text-muted-foreground shrink-0">{chat.time}</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-semibold text-muted-foreground truncate opacity-80">
                        {chat.lastMsg}
                    </p>
                    {chat.unread > 0 && (
                        <span className="size-5 flex items-center justify-center bg-primary text-white text-[10px] font-black rounded-lg ring-4 ring-primary/10 shrink-0">
                            {chat.unread}
                        </span>
                    )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
