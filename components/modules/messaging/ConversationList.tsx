"use client"

import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Search, Loader2 } from "lucide-react"

interface ConversationListProps {
  contacts: any[]
  selectedContact: any | null
  onSelectContact: (contact: any) => void
  loading: boolean
}

export function ConversationList({ contacts, selectedContact, onSelectContact, loading }: ConversationListProps) {
  return (
    <div className="w-[320px] flex flex-col border-r-2 border-border/40 bg-muted/20 h-full overflow-hidden shrink-0">
      {/* Search Header */}
      <div className="p-4 space-y-4">
        <h2 className="text-xl font-black tracking-tight">Messages</h2>
        <div className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
            <Input className="h-10 pl-10 rounded-xl border-2 border-border/40 bg-background/50 font-bold" placeholder="Search chats..." />
        </div>
      </div>

      {/* List Container */}
      <div className="flex-1 overflow-y-auto">
        {loading ? (
          <div className="flex justify-center py-10">
            <Loader2 className="size-5 animate-spin text-primary" />
          </div>
        ) : contacts.length > 0 ? (
          <div className="space-y-px">
            {contacts.map((chat) => {
              const isSelected = chat.id === selectedContact?.id
              return (
                <div 
                  key={chat.id} 
                  className={`
                    group relative flex items-center gap-4 p-4 transition-colors cursor-pointer border-l-4 
                    ${isSelected 
                      ? 'bg-primary/5 border-primary' 
                      : 'border-transparent hover:bg-primary/[0.02]'}
                  `}
                  onClick={() => onSelectContact(chat)}
                >
                  <div className="relative">
                      <Avatar className="size-12 rounded-2xl border-2 border-background shadow-sm">
                        <AvatarImage src={chat.avatar} />
                        <AvatarFallback className="bg-primary/10 text-primary font-black">
                          {chat.name.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="absolute -bottom-1 -right-1 size-4 bg-green-500 border-2 border-background rounded-full" />
                  </div>

                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 overflow-hidden">
                            <h4 className="font-black text-sm truncate">{chat.name}</h4>
                            <Badge variant="outline" className="text-[9px] font-bold uppercase px-1 h-4 border-primary/20 text-primary shrink-0 capitalize">
                                {chat.role}
                            </Badge>
                        </div>
                    </div>
                    <p className="text-xs font-semibold text-muted-foreground truncate opacity-80">
                        {chat.lastMsgText}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        ) : (
          <div className="text-center py-10 text-muted-foreground text-sm font-semibold italic">
            No contacts available.
          </div>
        )}
      </div>
    </div>
  )
}
