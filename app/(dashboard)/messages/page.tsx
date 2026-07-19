"use client"

import { useState, useEffect } from "react"
import { ConversationList } from "@/components/modules/messaging/ConversationList"
import { ChatWindow } from "@/components/modules/messaging/ChatWindow"
import { useUser } from "@/hooks/use-user"
import { Loader2, MessageSquare } from "lucide-react"

export default function MessagesPage() {
  const { user } = useUser()
  const [contacts, setContacts] = useState<any[]>([])
  const [selectedContact, setSelectedContact] = useState<any | null>(null)
  const [messages, setMessages] = useState<any[]>([])
  const [loadingContacts, setLoadingContacts] = useState(false)
  const [loadingMessages, setLoadingMessages] = useState(false)

  // Fetch list of active contacts/users
  const fetchContacts = async (showLoading = true) => {
    if (showLoading) setLoadingContacts(true)
    try {
      const res = await fetch("/api/messages")
      if (res.ok) {
        const data = await res.json()
        setContacts(data)
        // Auto-select first contact if none is selected
        if (data.length > 0 && !selectedContact) {
          setSelectedContact(data[0])
        }
      }
    } catch (err) {
      console.error(err)
    } finally {
      if (showLoading) setLoadingContacts(false)
    }
  }

  // Fetch thread messages between me and the selected contact
  const fetchMessages = async (contactId: string, showLoading = true) => {
    if (showLoading) setLoadingMessages(true)
    try {
      const res = await fetch(`/api/messages?userId=${contactId}`)
      if (res.ok) {
        const data = await res.json()
        setMessages(data)
      }
    } catch (err) {
      console.error(err)
    } finally {
      if (showLoading) setLoadingMessages(false)
    }
  }

  useEffect(() => {
    if (user) {
      fetchContacts(true)
    }
  }, [user])

  useEffect(() => {
    if (selectedContact) {
      fetchMessages(selectedContact.id, true)
    }
  }, [selectedContact])

  // Poll for messages in the selected contact's thread every 3 seconds
  useEffect(() => {
    if (!selectedContact) return

    const interval = setInterval(() => {
      fetchMessages(selectedContact.id, false)
    }, 3000)

    return () => clearInterval(interval)
  }, [selectedContact])

  // Poll for contact updates every 8 seconds
  useEffect(() => {
    if (!user) return

    const interval = setInterval(() => {
      fetchContacts(false)
    }, 8000)

    return () => clearInterval(interval)
  }, [user])

  const handleSendMessage = async (text: string) => {
    if (!selectedContact || !text.trim()) return

    try {
      const res = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          receiverId: selectedContact.id,
          text: text.trim(),
        }),
      })

      if (res.ok) {
        const newMsg = await res.json()
        setMessages((prev) => [...prev, newMsg])
        // Refresh contacts to update the last message text in sidebar
        fetchContacts(false)
      }
    } catch (err) {
      console.error(err)
    }
  }

  if (!user) return null

  return (
    <div className="flex h-[calc(100vh-8rem)] rounded-3xl border-2 border-border/40 bg-card/30 overflow-hidden animate-in fade-in duration-500">
      <ConversationList 
        contacts={contacts} 
        selectedContact={selectedContact} 
        onSelectContact={setSelectedContact}
        loading={loadingContacts}
      />
      {selectedContact ? (
        <ChatWindow 
          contact={selectedContact} 
          messages={messages} 
          onSendMessage={handleSendMessage}
          loading={loadingMessages}
          myUserId={user.id}
        />
      ) : (
        <div className="flex-1 flex flex-col items-center justify-center text-center space-y-3">
          <MessageSquare className="size-12 text-muted-foreground/30" />
          <p className="text-sm font-bold text-muted-foreground">Select a contact to start messaging.</p>
        </div>
      )}
    </div>
  )
}
