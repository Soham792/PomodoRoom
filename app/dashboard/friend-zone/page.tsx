"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Card, CardContent } from "@/components/ui/card"
import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardNav } from "@/components/dashboard-nav"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Search,
  Phone,
  Video,
  Info,
  Send,
  Image,
  Smile,
  Paperclip,
  Check,
  Plus,
  MessageSquare,
  Users,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { cn } from "@/lib/utils"

type Contact = {
  id: string
  name: string
  avatar: string
  status: "online" | "offline" | "away"
  lastSeen?: string
  isGroup?: boolean
  members?: number
}

type Message = {
  id: string
  sender: string
  senderId: string
  avatar: string
  text: string
  timestamp: Date
  isCurrentUser: boolean
  status?: "sent" | "delivered" | "read"
  reaction?: string
  isImage?: boolean
  imageUrl?: string
}

export default function FriendZonePage() {
  const [activeTab, setActiveTab] = useState("chats")
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null)
  const [messages, setMessages] = useState<Record<string, Message[]>>({})
  const [newMessage, setNewMessage] = useState("")
  const [showNewChatModal, setShowNewChatModal] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const contacts: Contact[] = [
    { id: "1", name: "Study Group", avatar: "SG", status: "online", isGroup: true, members: 5 },
    { id: "2", name: "Alex Johnson", avatar: "AJ", status: "online" },
    { id: "3", name: "Taylor Smith", avatar: "TS", status: "away", lastSeen: "1h ago" },
    { id: "4", name: "Jordan Lee", avatar: "JL", status: "online" },
    { id: "5", name: "Morgan Chen", avatar: "MC", status: "offline", lastSeen: "2h ago" },
    { id: "6", name: "Math Study Buddies", avatar: "MB", status: "online", isGroup: true, members: 3 },
    { id: "7", name: "Riley Wilson", avatar: "RW", status: "online" },
    { id: "8", name: "Casey Brown", avatar: "CB", status: "offline", lastSeen: "1d ago" },
  ]

  // Initialize messages for all contacts
  useEffect(() => {
    const initialMessages: Record<string, Message[]> = {}

    contacts.forEach((contact) => {
      const count = Math.floor(Math.random() * 10) + 1
      const msgs: Message[] = []

      for (let i = 0; i < count; i++) {
        const isCurrentUser = Math.random() > 0.5
        const timestamp = new Date()
        timestamp.setMinutes(timestamp.getMinutes() - i * 15)

        msgs.push({
          id: `${contact.id}-${i}`,
          sender: isCurrentUser ? "You" : contact.name,
          senderId: isCurrentUser ? "current-user" : contact.id,
          avatar: isCurrentUser ? "YO" : contact.avatar,
          text: getRandomMessage(contact.isGroup),
          timestamp,
          isCurrentUser,
          status: isCurrentUser ? (i === 0 ? "sent" : i === 1 ? "delivered" : "read") : undefined,
        })
      }

      // Add a random image message
      if (Math.random() > 0.7) {
        const isCurrentUser = Math.random() > 0.5
        const timestamp = new Date()
        timestamp.setMinutes(timestamp.getMinutes() - count * 15)

        msgs.push({
          id: `${contact.id}-image`,
          sender: isCurrentUser ? "You" : contact.name,
          senderId: isCurrentUser ? "current-user" : contact.id,
          avatar: isCurrentUser ? "YO" : contact.avatar,
          text: "Check this out!",
          timestamp,
          isCurrentUser,
          status: isCurrentUser ? "read" : undefined,
          isImage: true,
          imageUrl: "/placeholder.svg?height=200&width=300",
        })
      }

      initialMessages[contact.id] = msgs.sort((a, b) => a.timestamp.getTime() - b.timestamp.getTime())
    })

    setMessages(initialMessages)
  }, [])

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    if (selectedContact && messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" })
    }
  }, [messages, selectedContact])

  const getRandomMessage = (isGroup: boolean | undefined) => {
    const groupMessages = [
      "Has anyone started on the assignment yet?",
      "When is our next study session?",
      "I found a great resource for this topic!",
      "Can someone explain this concept?",
      "Let's schedule a meeting this week.",
      "Anyone want to join a study room later?",
      "How is everyone's progress on the project?",
      "I'm stuck on question 3, any help?",
      "Great job on the presentation yesterday!",
      "Don't forget the deadline is on Friday.",
    ]

    const directMessages = [
      "Hey, how's your study going?",
      "Did you understand the lecture today?",
      "Want to join my study room?",
      "Can you help me with this problem?",
      "Thanks for the notes!",
      "Are you free to study tomorrow?",
      "Have you started on the assignment?",
      "I found a good resource for that topic.",
      "Good luck on your exam!",
      "Let me know when you're available.",
    ]

    const messages = isGroup ? groupMessages : directMessages
    return messages[Math.floor(Math.random() * messages.length)]
  }

  const filteredContacts = contacts.filter((contact) => contact.name.toLowerCase().includes(searchQuery.toLowerCase()))

  const handleSendMessage = () => {
    if (!newMessage.trim() || !selectedContact) return

    const newMsg: Message = {
      id: `${selectedContact.id}-${Date.now()}`,
      sender: "You",
      senderId: "current-user",
      avatar: "YO",
      text: newMessage,
      timestamp: new Date(),
      isCurrentUser: true,
      status: "sent",
    }

    setMessages((prev) => ({
      ...prev,
      [selectedContact.id]: [...(prev[selectedContact.id] || []), newMsg],
    }))

    setNewMessage("")

    // Simulate reply after 1-3 seconds if not a group chat
    if (!selectedContact.isGroup) {
      const replyDelay = Math.floor(Math.random() * 2000) + 1000

      setTimeout(() => {
        const replyMsg: Message = {
          id: `${selectedContact.id}-reply-${Date.now()}`,
          sender: selectedContact.name,
          senderId: selectedContact.id,
          avatar: selectedContact.avatar,
          text: getRandomMessage(false),
          timestamp: new Date(),
          isCurrentUser: false,
        }

        setMessages((prev) => ({
          ...prev,
          [selectedContact.id]: [...(prev[selectedContact.id] || []), replyMsg],
        }))

        // Update message status after reply
        const updatedMessages = [...messages[selectedContact.id]]
        updatedMessages.forEach((msg) => {
          if (msg.isCurrentUser && msg.status === "sent") {
            msg.status = "read"
          }
        })

        setMessages((prev) => ({
          ...prev,
          [selectedContact.id]: updatedMessages,
        }))
      }, replyDelay)
    }
  }

  const getLastMessage = (contactId: string) => {
    const contactMessages = messages[contactId] || []
    return contactMessages.length > 0 ? contactMessages[contactMessages.length - 1] : null
  }

  const formatMessageTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "sent":
        return <Check className="h-3 w-3 text-muted-foreground" />
      case "delivered":
        return (
          <div className="flex">
            <Check className="h-3 w-3 text-muted-foreground" />
            <Check className="h-3 w-3 -ml-1 text-muted-foreground" />
          </div>
        )
      case "read":
        return (
          <div className="flex">
            <Check className="h-3 w-3 text-blue-500" />
            <Check className="h-3 w-3 -ml-1 text-blue-500" />
          </div>
        )
      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted">
      <DashboardHeader />
      <div className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <DashboardNav activeItem="chat" />
          </div>
          <div className="lg:col-span-9">
            <Card className="h-[calc(100vh-12rem)] overflow-hidden backdrop-blur-sm dark:bg-card/50">
              <CardContent className="flex h-full p-0">
                <div className="w-full border-r md:w-1/3">
                  <div className="border-b p-4">
                    <div className="mb-4 flex items-center justify-between">
                      <h2 className="text-xl font-bold">Friend Zone</h2>
                      <Dialog open={showNewChatModal} onOpenChange={setShowNewChatModal}>
                        <DialogTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <Plus className="h-5 w-5" />
                          </Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle>New Conversation</DialogTitle>
                            <DialogDescription>Create a new chat or group conversation</DialogDescription>
                          </DialogHeader>
                          <div className="grid gap-4 py-4">
                            <Tabs defaultValue="direct" className="w-full">
                              <TabsList className="grid w-full grid-cols-2">
                                <TabsTrigger value="direct">Direct Message</TabsTrigger>
                                <TabsTrigger value="group">Group Chat</TabsTrigger>
                              </TabsList>
                              <TabsContent value="direct" className="mt-4 space-y-4">
                                <div className="space-y-2">
                                  <Input placeholder="Search for contacts..." />
                                  <ScrollArea className="h-60">
                                    <div className="space-y-2 pr-3">
                                      {contacts
                                        .filter((contact) => !contact.isGroup)
                                        .map((contact) => (
                                          <div
                                            key={contact.id}
                                            className="flex cursor-pointer items-center gap-3 rounded-lg p-2 hover:bg-muted"
                                          >
                                            <Avatar>
                                              <AvatarFallback>{contact.avatar}</AvatarFallback>
                                            </Avatar>
                                            <div>
                                              <p className="font-medium">{contact.name}</p>
                                              <p className="text-xs text-muted-foreground">
                                                {contact.status === "online"
                                                  ? "Online"
                                                  : `Last seen ${contact.lastSeen}`}
                                              </p>
                                            </div>
                                          </div>
                                        ))}
                                    </div>
                                  </ScrollArea>
                                </div>
                              </TabsContent>
                              <TabsContent value="group" className="mt-4 space-y-4">
                                <div className="space-y-4">
                                  <Input placeholder="Group name" />
                                  <div className="space-y-2">
                                    <Label>Add members</Label>
                                    <Input placeholder="Search for contacts..." />
                                    <ScrollArea className="h-60">
                                      <div className="space-y-2 pr-3">
                                        {contacts
                                          .filter((contact) => !contact.isGroup)
                                          .map((contact) => (
                                            <div
                                              key={contact.id}
                                              className="flex cursor-pointer items-center justify-between gap-3 rounded-lg p-2 hover:bg-muted"
                                            >
                                              <div className="flex items-center gap-3">
                                                <Avatar>
                                                  <AvatarFallback>{contact.avatar}</AvatarFallback>
                                                </Avatar>
                                                <p className="font-medium">{contact.name}</p>
                                              </div>
                                              <Checkbox id={`add-${contact.id}`} />
                                            </div>
                                          ))}
                                      </div>
                                    </ScrollArea>
                                  </div>
                                </div>
                              </TabsContent>
                            </Tabs>
                          </div>
                          <DialogFooter>
                            <Button variant="outline" onClick={() => setShowNewChatModal(false)}>
                              Cancel
                            </Button>
                            <Button onClick={() => setShowNewChatModal(false)}>Create</Button>
                          </DialogFooter>
                        </DialogContent>
                      </Dialog>
                    </div>
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        placeholder="Search messages"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-9"
                      />
                    </div>
                  </div>

                  <Tabs value={activeTab} onValueChange={setActiveTab} className="px-4 pt-4">
                    <TabsList className="grid w-full grid-cols-2">
                      <TabsTrigger value="chats" className="flex items-center gap-2">
                        <MessageSquare className="h-4 w-4" />
                        <span>Chats</span>
                      </TabsTrigger>
                      <TabsTrigger value="contacts" className="flex items-center gap-2">
                        <Users className="h-4 w-4" />
                        <span>Contacts</span>
                      </TabsTrigger>
                    </TabsList>
                  </Tabs>

                  <ScrollArea className="h-[calc(100%-8rem)]">
                    <div className="space-y-1 p-4">
                      {filteredContacts.map((contact) => {
                        const lastMessage = getLastMessage(contact.id)

                        return (
                          <div
                            key={contact.id}
                            className={cn(
                              "flex cursor-pointer items-center gap-3 rounded-lg p-3 transition-colors hover:bg-muted/50",
                              selectedContact?.id === contact.id && "bg-muted",
                            )}
                            onClick={() => setSelectedContact(contact)}
                          >
                            <div className="relative">
                              <Avatar>
                                <AvatarFallback>{contact.avatar}</AvatarFallback>
                              </Avatar>
                              {contact.status === "online" && (
                                <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-background bg-green-500" />
                              )}
                              {contact.status === "away" && (
                                <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-background bg-yellow-500" />
                              )}
                            </div>
                            <div className="flex-1 overflow-hidden">
                              <div className="flex items-center justify-between">
                                <h3 className="font-medium">{contact.name}</h3>
                                {lastMessage && (
                                  <span className="text-xs text-muted-foreground">
                                    {formatMessageTime(lastMessage.timestamp)}
                                  </span>
                                )}
                              </div>
                              <div className="flex items-center gap-1 truncate text-sm text-muted-foreground">
                                {lastMessage && (
                                  <>
                                    {lastMessage.isCurrentUser && (
                                      <span className="mr-1">{getStatusIcon(lastMessage.status || "")}</span>
                                    )}
                                    {lastMessage.isImage ? (
                                      <span className="flex items-center gap-1">
                                        <Image className="h-3 w-3" />
                                        Photo
                                      </span>
                                    ) : (
                                      <span className="truncate">
                                        {lastMessage.isCurrentUser ? "You: " : ""}
                                        {lastMessage.text}
                                      </span>
                                    )}
                                  </>
                                )}
                                {!lastMessage && <span>Start a conversation</span>}
                              </div>
                            </div>
                            {contact.isGroup && (
                              <Badge variant="outline" className="hidden shrink-0 sm:flex">
                                {contact.members} members
                              </Badge>
                            )}
                          </div>
                        )
                      })}
                    </div>
                  </ScrollArea>
                </div>

                {selectedContact ? (
                  <div className="flex h-full flex-col">
                    <div className="flex items-center justify-between border-b p-4">
                      <div className="flex items-center gap-3">
                        <Avatar>
                          <AvatarFallback>{selectedContact.avatar}</AvatarFallback>
                        </Avatar>
                        <div>
                          <h3 className="font-medium">{selectedContact.name}</h3>
                          <p className="text-xs text-muted-foreground">
                            {selectedContact.isGroup
                              ? `${selectedContact.members} members`
                              : selectedContact.status === "online"
                                ? "Online"
                                : `Last seen ${selectedContact.lastSeen}`}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="icon">
                          <Phone className="h-5 w-5" />
                        </Button>
                        <Button variant="ghost" size="icon">
                          <Video className="h-5 w-5" />
                        </Button>
                        <Button variant="ghost" size="icon">
                          <Info className="h-5 w-5" />
                        </Button>
                      </div>
                    </div>

                    <ScrollArea className="flex-1 p-4">
                      <div className="space-y-4">
                        {messages[selectedContact.id]?.map((message, index) => (
                          <div
                            key={message.id}
                            className={cn("flex gap-3", message.isCurrentUser && "flex-row-reverse")}
                          >
                            {(!message.isCurrentUser ||
                              index === 0 ||
                              messages[selectedContact.id][index - 1].senderId !== message.senderId) && (
                              <Avatar className="mt-1 h-8 w-8">
                                <AvatarFallback className="text-xs">{message.avatar}</AvatarFallback>
                              </Avatar>
                            )}
                            <div
                              className={cn(
                                "max-w-[70%] rounded-lg px-4 py-2",
                                message.isCurrentUser ? "bg-primary text-primary-foreground" : "bg-muted",
                              )}
                            >
                              {!message.isCurrentUser && selectedContact.isGroup && (
                                <p className="mb-1 text-xs font-medium">{message.sender}</p>
                              )}
                              {message.isImage ? (
                                <div className="space-y-2">
                                  <p>{message.text}</p>
                                  <img
                                    src={message.imageUrl || "/placeholder.svg"}
                                    alt="Shared image"
                                    className="rounded-md"
                                  />
                                </div>
                              ) : (
                                <p>{message.text}</p>
                              )}
                              <div className="mt-1 flex items-center justify-end gap-1">
                                <span className="text-xs opacity-70">{formatMessageTime(message.timestamp)}</span>
                                {message.isCurrentUser && message.status && (
                                  <span>{getStatusIcon(message.status)}</span>
                                )}
                              </div>
                            </div>
                          </div>
                        ))}
                        <div ref={messagesEndRef} />
                      </div>
                    </ScrollArea>

                    <div className="border-t p-4">
                      <div className="flex gap-2">
                        <div className="flex gap-1">
                          <Button variant="ghost" size="icon" className="h-10 w-10 shrink-0 text-muted-foreground">
                            <Paperclip className="h-5 w-5" />
                          </Button>
                          <Button variant="ghost" size="icon" className="h-10 w-10 shrink-0 text-muted-foreground">
                            <Image className="h-5 w-5" />
                          </Button>
                          <Button variant="ghost" size="icon" className="h-10 w-10 shrink-0 text-muted-foreground">
                            <Smile className="h-5 w-5" />
                          </Button>
                        </div>
                        <Input
                          placeholder="Type a message..."
                          value={newMessage}
                          onChange={(e) => setNewMessage(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") handleSendMessage()
                          }}
                          className="flex-1"
                        />
                        <Button onClick={handleSendMessage} className="h-10 w-10 shrink-0 rounded-full p-0">
                          <Send className="h-5 w-5" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="flex h-full flex-1 flex-col items-center justify-center">
                    <div className="mb-4 rounded-full bg-primary/10 p-6 text-primary">
                      <MessageSquare className="h-10 w-10" />
                    </div>
                    <h3 className="mb-2 text-xl font-semibold">Select a conversation</h3>
                    <p className="mb-6 text-center text-muted-foreground">
                      Choose a contact or group to start chatting
                    </p>
                    <Button onClick={() => setShowNewChatModal(true)}>Start a new conversation</Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

// Missing component from the cut-off
function Label({ children }) {
  return <div className="mb-2 text-sm font-medium">{children}</div>
}

// Missing component from the cut-off
function Checkbox({ id }) {
  return (
    <div className="flex h-5 w-5 items-center justify-center rounded-md border border-primary">
      <Check className="h-3 w-3 text-primary opacity-0 hover:opacity-100" />
    </div>
  )
}

