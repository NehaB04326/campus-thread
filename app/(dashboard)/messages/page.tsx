"use client"

import { ConversationList } from "@/components/modules/messaging/ConversationList"
import { ChatWindow } from "@/components/modules/messaging/ChatWindow"
import { PageHeader } from "@/components/shared/PageHeader"

export default function MessagingPage() {
  return (
    <div className="flex flex-col gap-4">
      <PageHeader
        title="Messages"
        description="Connect and chat with mentors, peers, and recruiters"
      />
      <div className="h-[calc(100vh-14rem)] flex rounded-3xl border-2 border-border/40 bg-white/40 dark:bg-black/20 shadow-sm overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-700">
        <ConversationList />
        <ChatWindow />
      </div>
    </div>
  )
}
