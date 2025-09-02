"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardNav } from "@/components/dashboard-nav"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import {
  Search,
  Phone,
  Video,
  Info,
  Send,
  Smile,
  Paperclip,
  Check,
  Plus,
  MessageSquare,
  Sparkles,
  Pin,
  File,
  Bookmark,
  MoreVertical,
  AlignLeft,
  Archive,
  BellOff,
  Trash2,
  Filter,
  Settings,
} from "lucide-react"
import { cn } from "@/lib/utils"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Checkbox } from "@/components/ui/checkbox"

// Define types
type Contact = {
  id: string
  name: string
  avatar: string
  status: "online" | "offline" | "away"
  lastSeen?: string
  isGroup?: boolean
  members?: number
  isPinned?: boolean
  isStudyGroup?: boolean
  unread?: number
  lastMessage?: {
    text: string
    time: string
    isRead: boolean
  }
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
  isFile?: boolean
  fileName?: string
  fileSize?: string
}

export default function MessagesPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null)
  const [messages, setMessages] = useState<Record<string, Message[]>>({})
  const [newMessage, setNewMessage] = useState("")
  const [showNewChatModal, setShowNewChatModal] = useState(false)
  const [activeTab, setActiveTab] = useState("all")
  const [showEmojiPicker, setShowEmojiPicker] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  // Sample contacts
  const contacts: Contact[] = [
    {
      id: "1",
      name: "Study Squad",
      avatar: "SS",
      status: "online",
      isGroup: true,
      members: 5,
      isPinned: true,
      isStudyGroup: true,
      lastMessage: {
        text: "Who's joining the session tonight?",
        time: "10:45 AM",
        isRead: true,
      },
    },
    {
      id: "2",
      name: "Alex Johnson",
      avatar: "AJ",
      status: "online",
      unread: 3,
      lastMessage: {
        text: "I've shared my notes in the drive folder",
        time: "9:30 AM",
        isRead: false,
      },
    },
    {
      id: "3",
      name: "Taylor Smith",
      avatar: "TS",
      status: "away",
      lastSeen: "1h ago",
      lastMessage: {
        text: "Can we go over the math problems?",
        time: "Yesterday",
        isRead: true,
      },
    },
    {
      id: "4",
      name: "Jordan Lee",
      avatar: "JL",
      status: "online",
      isPinned: true,
      lastMessage: {
        text: "Thanks for your help with the project!",
        time: "Yesterday",
        isRead: true,
      },
    },
    {
      id: "5",
      name: "Morgan Chen",
      avatar: "MC",
      status: "offline",
      lastSeen: "2h ago",
      lastMessage: {
        text: "Let me know when you're free to study",
        time: "Monday",
        isRead: true,
      },
    },
    {
      id: "6",
      name: "Math Study Buddies",
      avatar: "MB",
      status: "online",
      isGroup: true,
      members: 3,
      isStudyGroup: true,
      lastMessage: {
        text: "Alex: I found a great resource for calculus",
        time: "Monday",
        isRead: true,
      },
    },
    {
      id: "7",
      name: "Riley Wilson",
      avatar: "RW",
      status: "online",
      lastMessage: {
        text: "Are you going to the study session?",
        time: "Sunday",
        isRead: true,
      },
    },
    {
      id: "8",
      name: "Physics Group",
      avatar: "PG",
      status: "online",
      isGroup: true,
      members: 4,
      isStudyGroup: true,
      lastMessage: {
        text: "Morgan: Don't forget the lab report due Friday",
        time: "Last week",
        isRead: true,
      },
    },
  ]

  // Initialize messages for all contacts
  useEffect(() => {
    const initialMessages: Record<string, Message[]> = {}

    contacts.forEach((contact) => {
      const count = Math.floor(Math.random() * 10) + 3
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
          text: getRandomMessage(contact.isGroup, contact.isStudyGroup),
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
          imageUrl: "/placeholder.svg?height=200&width=300&text=Study+Notes",
        })
      }

      // Add a random file message
      if (Math.random() > 0.6) {
        const isCurrentUser = Math.random() > 0.5
        const timestamp = new Date()
        timestamp.setMinutes(timestamp.getMinutes() - count * 20)

        msgs.push({
          id: `${contact.id}-file`,
          sender: isCurrentUser ? "You" : contact.name,
          senderId: isCurrentUser ? "current-user" : contact.id,
          avatar: isCurrentUser ? "YO" : contact.avatar,
          text: "Here's the document I mentioned",
          timestamp,
          isCurrentUser,
          status: isCurrentUser ? "read" : undefined,
          isFile: true,
          fileName: contact.isStudyGroup ? "lecture_notes.pdf" : "assignment.pdf",
          fileSize: "2.4 MB",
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

  // Random message generator based on contact type
  const getRandomMessage = (isGroup: boolean | undefined, isStudyGroup: boolean | undefined) => {
    const studyGroupMessages = [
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

    const groupMessages = [
      "What's everyone up to?",
      "Has anyone seen the latest announcement?",
      "Should we meet up this weekend?",
      "Who's joining tonight?",
      "Thanks for organizing!",
      "I'll be a few minutes late.",
      "Great idea! Let's do that.",
      "Can everyone make it?",
      "Here's the link to join.",
      "Is everyone ready?",
    ]

    const directMessages = [
      "How's your study going?",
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

    if (isStudyGroup) {
      return studyGroupMessages[Math.floor(Math.random() * studyGroupMessages.length)]
    } else if (isGroup) {
      return groupMessages[Math.floor(Math.random() * groupMessages.length)]
    } else {
      return directMessages[Math.floor(Math.random() * directMessages.length)]
    }
  }

  // Filter contacts based on search and active tab
  const filteredContacts = contacts
    .filter(
      (contact) =>
        contact.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        contact.lastMessage?.text.toLowerCase().includes(searchQuery.toLowerCase()),
    )
    .filter((contact) => {
      if (activeTab === "all") return true
      if (activeTab === "unread") return contact.unread && contact.unread > 0
      if (activeTab === "groups") return contact.isGroup
      if (activeTab === "pinned") return contact.isPinned
      return true
    })

  // Handle sending a new message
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
          text: getRandomMessage(false, false),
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

  // Format message time
  const formatMessageTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
  }

  // Get message status icon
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

  // Handle file upload
  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file || !selectedContact) return

    const isImage = file.type.startsWith("image/")

    const newMsg: Message = {
      id: `${selectedContact.id}-${Date.now()}`,
      sender: "You",
      senderId: "current-user",
      avatar: "YO",
      text: isImage ? "Sent an image" : `Sent a file: ${file.name}`,
      timestamp: new Date(),
      isCurrentUser: true,
      status: "sent",
      isImage: isImage,
      imageUrl: isImage ? "/placeholder.svg?height=200&width=300&text=Uploaded+Image" : undefined,
      isFile: !isImage,
      fileName: !isImage ? file.name : undefined,
      fileSize: `${(file.size / (1024 * 1024)).toFixed(2)} MB`,
    }

    setMessages((prev) => ({
      ...prev,
      [selectedContact.id]: [...(prev[selectedContact.id] || []), newMsg],
    }))

    // Reset the file input
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  // Pin/unpin a contact
  const togglePinContact = (contactId: string, event: React.MouseEvent) => {
    event.stopPropagation()
    // In a real app, this would update the database
    // For now, we'll just log it
    console.log(`Toggled pin for contact ${contactId}`)
  }

  // Handle emoji selection (simplified)
  const handleEmojiSelect = (emoji: string) => {
    setNewMessage((prev) => prev + emoji)
    setShowEmojiPicker(false)
  }

  // Common emojis for the sample picker
  const commonEmojis = ["😊", "👍", "👋", "🔥", "💯", "👏", "🙏", "❤️", "😂", "🎉"]

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted">
      <DashboardHeader />
      <div className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <DashboardNav activeItem="messages" />
          </div>
          <div className="lg:col-span-9">
            <Card className="h-[calc(100vh-12rem)] overflow-hidden backdrop-blur-sm dark:bg-card/50">
              <CardContent className="flex h-full p-0">
                {/* Sidebar with contacts */}
                <div className="border-r min-w-[280px] max-w-[320px] relative flex flex-col">
                  <div className="border-b p-4">
                    <div className="mb-4 flex items-center justify-between">
                      <h2 className="text-xl font-bold">Messages</h2>
                      <div className="flex items-center gap-2">
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Button variant="ghost" size="icon">
                                <Settings className="h-5 w-5" />
                              </Button>
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>Message Settings</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>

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
                    </div>

                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        placeholder="Search messages"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-9 pr-9"
                      />
                      <Button
                        variant="ghost"
                        size="icon"
                        className="absolute right-1 top-1/2 h-7 w-7 -translate-y-1/2 text-muted-foreground"
                      >
                        <Filter className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  <Tabs value={activeTab} onValueChange={setActiveTab} className="px-4 pt-4">
                    <TabsList className="grid w-full grid-cols-4">
                      <TabsTrigger value="all">All</TabsTrigger>
                      <TabsTrigger value="unread">
                        <div className="flex items-center gap-1">
                          <span>Unread</span>
                          {contacts.reduce((count, contact) => count + (contact.unread || 0), 0) > 0 && (
                            <Badge
                              variant="destructive"
                              className="h-5 w-5 p-0 flex items-center justify-center text-xs"
                            >
                              {contacts.reduce((count, contact) => count + (contact.unread || 0), 0)}
                            </Badge>
                          )}
                        </div>
                      </TabsTrigger>
                      <TabsTrigger value="groups">Groups</TabsTrigger>
                      <TabsTrigger value="pinned">Pinned</TabsTrigger>
                    </TabsList>
                  </Tabs>

                  <ScrollArea className="flex-1">
                    <div className="space-y-1 p-4">
                      {filteredContacts.length > 0 ? (
                        filteredContacts.map((contact) => (
                          <div
                            key={contact.id}
                            className={cn(
                              "flex cursor-pointer items-start gap-3 rounded-lg p-3 transition-colors relative",
                              selectedContact?.id === contact.id
                                ? "bg-primary/10 hover:bg-primary/20"
                                : "hover:bg-muted/50",
                              contact.isPinned && "border-l-2 border-primary",
                            )}
                            onClick={() => setSelectedContact(contact)}
                          >
                            <div className="relative flex-shrink-0">
                              <Avatar className="h-10 w-10">
                                <AvatarFallback>{contact.avatar}</AvatarFallback>
                              </Avatar>
                              {contact.status === "online" && (
                                <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-background bg-green-500" />
                              )}
                              {contact.status === "away" && (
                                <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-background bg-yellow-500" />
                              )}
                            </div>

                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between mb-1">
                                <div className="flex items-center">
                                  <h3 className="font-medium truncate">{contact.name}</h3>
                                  {contact.isStudyGroup && (
                                    <Badge variant="outline" className="ml-2 py-0 h-5 bg-primary/5">
                                      <Sparkles className="h-3 w-3 mr-1" /> Study
                                    </Badge>
                                  )}
                                </div>
                                <span className="text-xs text-muted-foreground whitespace-nowrap">
                                  {contact.lastMessage?.time}
                                </span>
                              </div>

                              <div className="flex items-center gap-1 text-sm">
                                <p className="truncate text-muted-foreground">{contact.lastMessage?.text}</p>
                              </div>
                            </div>

                            {/* Controls that appear on hover */}
                            <div className="absolute right-3 top-3 flex gap-1 opacity-0 group-hover:opacity-100 hover:opacity-100 transition-opacity">
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-6 w-6"
                                onClick={(e) => togglePinContact(contact.id, e)}
                              >
                                <Pin className="h-3.5 w-3.5" />
                              </Button>
                            </div>

                            {/* Unread indicator */}
                            {contact.unread && contact.unread > 0 && (
                              <Badge variant="default" className="h-5 w-5 p-0 flex items-center justify-center">
                                {contact.unread}
                              </Badge>
                            )}
                          </div>
                        ))
                      ) : (
                        <div className="flex flex-col items-center justify-center py-10 text-center">
                          <MessageSquare className="h-10 w-10 text-muted-foreground mb-2 opacity-50" />
                          <p className="text-muted-foreground">No conversations found</p>
                          <p className="text-xs text-muted-foreground mt-1">Try a different search or filter</p>
                        </div>
                      )}
                    </div>
                  </ScrollArea>
                </div>

                {/* Chat Area */}
                {selectedContact ? (
                  <div className="flex-1 flex flex-col h-full">
                    {/* Chat Header */}
                    <div className="flex items-center justify-between border-b p-4 bg-card/50 backdrop-blur-sm">
                      <div className="flex items-center gap-3">
                        <Avatar>
                          <AvatarFallback>{selectedContact.avatar}</AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="font-medium">{selectedContact.name}</h3>
                            {selectedContact.isStudyGroup && (
                              <Badge variant="outline" className="py-0 h-5 bg-primary/5">
                                <Sparkles className="h-3 w-3 mr-1" /> Study Group
                              </Badge>
                            )}
                          </div>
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
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Button variant="ghost" size="icon">
                                <Phone className="h-5 w-5" />
                              </Button>
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>Call</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>

                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Button variant="ghost" size="icon">
                                <Video className="h-5 w-5" />
                              </Button>
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>Video Call</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>

                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreVertical className="h-5 w-5" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Conversation Options</DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem>
                              <Info className="mr-2 h-4 w-4" />
                              <span>View Info</span>
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <AlignLeft className="mr-2 h-4 w-4" />
                              <span>Search in Conversation</span>
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Archive className="mr-2 h-4 w-4" />
                              <span>Archive Chat</span>
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Bookmark className="mr-2 h-4 w-4" />
                              <span>{selectedContact.isPinned ? "Unpin" : "Pin"}</span>
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem>
                              <BellOff className="mr-2 h-4 w-4" />
                              <span>Mute Notifications</span>
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="text-destructive focus:bg-destructive/10 focus:text-destructive">
                              <Trash2 className="mr-2 h-4 w-4" />
                              <span>Delete Conversation</span>
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </div>

                    {/* Messages Area */}
                    <ScrollArea className="flex-1 p-4 bg-gradient-to-b from-background/40 to-muted/30">
                      <div className="space-y-4">
                        {/* Date separator */}
                        <div className="flex items-center justify-center">
                          <div className="flex items-center">
                            <div className="h-px w-16 bg-border"></div>
                            <span className="px-2 text-xs text-muted-foreground">Today</span>
                            <div className="h-px w-16 bg-border"></div>
                          </div>
                        </div>

                        {messages[selectedContact.id]?.map((message, index) => {
                          // Check if we need to show the sender avatar (for grouped messages from same sender)
                          const showAvatar =
                            index === 0 ||
                            messages[selectedContact.id][index - 1].senderId !== message.senderId ||
                            // Show avatar if previous message was more than 5 minutes ago
                            message.timestamp.getTime() - messages[selectedContact.id][index - 1].timestamp.getTime() >
                              5 * 60 * 1000

                          return (
                            <div
                              key={message.id}
                              className={cn(
                                "flex gap-3",
                                message.isCurrentUser ? "flex-row-reverse" : "flex-row",
                                !showAvatar && !message.isCurrentUser && "pl-10", // Add padding if avatar is not shown
                                !showAvatar && message.isCurrentUser && "pr-10", // Add padding if avatar is not shown
                              )}
                            >
                              {showAvatar && (
                                <Avatar className="mt-1 h-8 w-8 flex-shrink-0">
                                  <AvatarFallback className="text-xs">{message.avatar}</AvatarFallback>
                                </Avatar>
                              )}

                              <div
                                className={cn(
                                  "group relative max-w-[70%] rounded-lg px-4 py-2 shadow-sm",
                                  message.isCurrentUser ? "bg-primary text-primary-foreground" : "bg-muted",
                                  message.isFile && "space-y-2", // Add spacing when it's a file message
                                )}
                              >
                                {!message.isCurrentUser && selectedContact.isGroup && showAvatar && (
                                  <p className="mb-1 text-xs font-medium">{message.sender}</p>
                                )}

                                {message.isImage ? (
                                  <div className="space-y-2">
                                    <p>{message.text}</p>
                                    <div className="overflow-hidden rounded-md">
                                      <img
                                        src={message.imageUrl || "/placeholder.svg"}
                                        alt="Shared image"
                                        className="w-full object-cover transition-transform hover:scale-[1.02]"
                                      />
                                    </div>
                                  </div>
                                ) : message.isFile ? (
                                  <div className="space-y-2">
                                    <p>{message.text}</p>
                                    <div className="flex items-center gap-3 rounded-md border bg-background p-3">
                                      <div className="rounded-full bg-primary/10 p-2 text-primary">
                                        <File className="h-5 w-5" />
                                      </div>
                                      <div className="flex-1 min-w-0">
                                        <p className="font-medium truncate">{message.fileName}</p>
                                        <p className="text-xs text-muted-foreground">{message.fileSize}</p>
                                      </div>
                                      <Button variant="ghost" size="sm" className="gap-1">
                                        <Download className="h-4 w-4" />
                                        <span className="sr-only">Download</span>
                                      </Button>
                                    </div>
                                  </div>
                                ) : (
                                  <p>{message.text}</p>
                                )}

                                <div
                                  className={cn(
                                    "mt-1 flex items-center gap-1",
                                    message.isCurrentUser ? "justify-end" : "justify-start",
                                  )}
                                >
                                  <span className="text-xs opacity-70">{formatMessageTime(message.timestamp)}</span>
                                  {message.isCurrentUser && message.status && (
                                    <span>{getStatusIcon(message.status)}</span>
                                  )}
                                </div>

                                {/* Message reactions (will appear on hover) */}
                                <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 hidden group-hover:flex items-center bg-card rounded-full shadow-md p-1 border opacity-0 group-hover:opacity-100 transition-opacity">
                                  {["👍", "❤️", "😂", "😮", "🙏"].map((emoji) => (
                                    <button
                                      key={emoji}
                                      className="p-1 hover:bg-muted rounded-full transition-colors"
                                      onClick={() => console.log(`Reacted with ${emoji}`)}
                                    >
                                      {emoji}
                                    </button>
                                  ))}
                                </div>
                              </div>
                            </div>
                          )
                        })}
                        <div ref={messagesEndRef} />
                      </div>
                    </ScrollArea>

                    {/* Message Input Area */}
                    <div className="border-t p-4 bg-card/50 backdrop-blur-sm">
                      <div className="flex gap-2">
                        <div className="flex gap-1">
                          <input type="file" ref={fileInputRef} className="hidden" onChange={handleFileUpload} />
                          <TooltipProvider>
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  className="h-10 w-10 shrink-0 text-muted-foreground hover:text-foreground transition-colors"
                                  onClick={() => fileInputRef.current?.click()}
                                >
                                  <Paperclip className="h-5 w-5" />
                                </Button>
                              </TooltipTrigger>
                              <TooltipContent side="top">
                                <p>Attach file</p>
                              </TooltipContent>
                            </Tooltip>
                          </TooltipProvider>

                          <TooltipProvider>
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  className="h-10 w-10 shrink-0 text-muted-foreground hover:text-foreground transition-colors"
                                  onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                                >
                                  <Smile className="h-5 w-5" />
                                </Button>
                              </TooltipTrigger>
                              <TooltipContent side="top">
                                <p>Emoji</p>
                              </TooltipContent>
                            </Tooltip>
                          </TooltipProvider>
                        </div>

                        <div className="relative flex-1">
                          <Input
                            placeholder="Type a message..."
                            value={newMessage}
                            onChange={(e) => setNewMessage(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === "Enter") handleSendMessage()
                            }}
                            className="h-10 pr-10"
                          />
                          {/* Simple emoji picker */}
                          {showEmojiPicker && (
                            <div className="absolute bottom-12 left-0 bg-card rounded-lg shadow-lg border p-2 grid grid-cols-5 gap-1 z-50">
                              {commonEmojis.map((emoji) => (
                                <button
                                  key={emoji}
                                  className="text-lg p-2 hover:bg-muted rounded-md transition-colors"
                                  onClick={() => handleEmojiSelect(emoji)}
                                >
                                  {emoji}
                                </button>
                              ))}
                            </div>
                          )}
                        </div>

                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Button
                                onClick={handleSendMessage}
                                className="h-10 w-10 shrink-0 rounded-full p-0 bg-primary hover:bg-primary/90 transition-colors"
                              >
                                <Send className="h-5 w-5" />
                              </Button>
                            </TooltipTrigger>
                            <TooltipContent side="top">
                              <p>Send message</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="flex h-full flex-1 flex-col items-center justify-center bg-muted/10">
                    <div className="mb-4 rounded-full bg-primary/10 p-6 text-primary">
                      <MessageSquare className="h-10 w-10" />
                    </div>
                    <h3 className="mb-2 text-xl font-semibold">Your Messaging Hub</h3>
                    <p className="mb-6 max-w-md text-center text-muted-foreground">
                      Select a conversation to start chatting or create a new one to collaborate with your study
                      partners
                    </p>
                    <Button onClick={() => setShowNewChatModal(true)} className="gap-2">
                      <Plus className="h-4 w-4" />
                      Start a new conversation
                    </Button>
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

// Label component for dialog
function Label({ children }: { children: React.ReactNode }) {
  return <div className="mb-2 text-sm font-medium">{children}</div>
}

// Missing icon definitions
function Download({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  )
}

