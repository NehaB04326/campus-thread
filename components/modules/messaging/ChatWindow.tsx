"use client"

import { useState, useRef, useEffect } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { 
  SendHorizontal, 
  Loader2,
  MoreVertical,
  Search,
  Video
} from "lucide-react"

interface ChatWindowProps {
  contact: any
  messages: any[]
  onSendMessage: (text: string) => void
  loading: boolean
  myUserId: string
}

export function ChatWindow({ contact, messages, onSendMessage, loading, myUserId }: ChatWindowProps) {
  const [inputText, setInputText] = useState("")
  const messagesEndRef = useRef<HTMLDivElement | null>(null)

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault()
    if (!inputText.trim()) return
    onSendMessage(inputText)
    setInputText("")
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      if (!inputText.trim()) return
      onSendMessage(inputText)
      setInputText("")
    }
  }

  // Scroll to bottom helper
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages, loading])

  // Format timestamp helper
  const formatTime = (isoString: string) => {
    try {
      const d = new Date(isoString)
      return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    } catch {
      return ""
    }
  }

  return (
    <div className="flex-1 flex flex-col bg-background/50 h-full overflow-hidden">
      {/* Header */}
      <header className="h-16 shrink-0 flex items-center justify-between px-6 border-b-2 border-border/40 bg-card z-10">
        <div className="flex items-center gap-4">
            <Avatar className="size-10 rounded-xl border-2 border-border/40 shadow-sm">
                <AvatarImage src={contact.avatar} />
                <AvatarFallback className="bg-primary/10 text-primary font-black">
                  {contact.name.charAt(0)}
                </AvatarFallback>
            </Avatar>
            <div>
                <div className="flex items-center gap-2">
                    <h3 className="font-black text-sm tracking-tight text-foreground leading-tight">{contact.name}</h3>
                    <Badge className="bg-primary/10 text-primary border-none text-[8px] font-black uppercase px-2 h-4 rounded-full capitalize">{contact.role}</Badge>
                </div>
                <div className="flex items-center gap-2 pt-0.5">
                    <span className="relative flex size-2">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75"></span>
                        <span className="relative inline-flex size-2 rounded-full bg-green-500"></span>
                    </span>
                    <span className="text-[10px] font-bold text-green-600 uppercase tracking-wider">Live Chat Syncing</span>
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
        {loading ? (
          <div className="flex justify-center items-center h-full">
            <Loader2 className="size-8 animate-spin text-primary" />
          </div>
        ) : messages.length > 0 ? (
          messages.map((msg, i) => {
            const isMe = msg.senderId === myUserId
            return (
              <div key={msg.id || i} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[70%] space-y-1 ${isMe ? 'items-end' : 'items-start'}`}>
                  <div className={`
                    p-4 rounded-2xl text-sm font-medium leading-relaxed shadow-sm
                    ${isMe 
                        ? 'bg-primary text-white rounded-tr-none' 
                        : 'bg-card border-2 border-border/40 text-foreground rounded-tl-none'}
                  `}>
                    {msg.text}
                  </div>
                  <p className={`text-[10px] font-black uppercase tracking-widest text-muted-foreground opacity-50 px-1`}>
                    {formatTime(msg.createdAt)}
                  </p>
                </div>
              </div>
            )
          })
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-muted-foreground italic text-sm">
            Say hello to start the conversation!
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Bar */}
      <form onSubmit={handleSend} className="p-6 shrink-0 border-t-2 border-border/40 bg-card/10 backdrop-blur-md">
        <div className="max-w-4xl mx-auto flex items-end gap-3">
            <div className="flex-1 relative">
                <textarea 
                  className="w-full max-h-32 min-h-[44px] h-[44px] py-3 px-4 rounded-2xl border-2 border-border/40 bg-card/40 font-bold text-sm focus:outline-none focus:border-primary/40 focus:ring-4 focus:ring-primary/10 transition-all resize-none overflow-hidden"
                  placeholder="Type your message..."
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyDown={handleKeyDown}
                />
            </div>

            <Button 
              type="submit" 
              className="size-11 rounded-2xl font-black shadow-lg shadow-primary/20 bg-primary hover:scale-[1.02] active:scale-95 transition-all mb-0.5"
              disabled={!inputText.trim()}
            >
                <SendHorizontal className="size-5 text-white" />
            </Button>
        </div>
      </form>
    </div>
  )
}
