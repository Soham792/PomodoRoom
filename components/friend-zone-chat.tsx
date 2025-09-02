"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Send, Smile } from "lucide-react"
import { cn } from "@/lib/utils"

type Message = {
  id: string
  sender: string
  avatar: string
  text: string
  timestamp: Date
  isCurrentUser: boolean
}

const initialMessages: Message[] = [
  {
    id: "1",
    sender: "Alex",
    avatar: "A",
    text: "Hey everyone! How's the studying going?",
    timestamp: new Date(Date.now() - 1000 * 60 * 60),
    isCurrentUser: false,
  },
  {
    id: "2",
    sender: "Taylor",
    avatar: "T",
    text: "Just finished my math problems. Taking a short break now.",
    timestamp: new Date(Date.now() - 1000 * 60 * 30),
    isCurrentUser: false,
  },
  {
    id: "3",
    sender: "You",
    avatar: "Y",
    text: "I'm working on my history essay. Need to finish it by tomorrow.",
    timestamp: new Date(Date.now() - 1000 * 60 * 15),
    isCurrentUser: true,
  },
  {
    id: "4",
    sender: "Jordan",
    avatar: "J",
    text: "Anyone want to join my study room after the break?",
    timestamp: new Date(Date.now() - 1000 * 60 * 5),
    isCurrentUser: false,
  },
]

export function FriendZoneChat() {
  const [messages, setMessages] = useState<Message[]>(initialMessages)
  const [newMessage, setNewMessage] = useState("")
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const sendMessage = () => {
    if (newMessage.trim() === "") return

    const message: Message = {
      id: Date.now().toString(),
      sender: "You",
      avatar: "Y",
      text: newMessage,
      timestamp: new Date(),
      isCurrentUser: true,
    }

    setMessages([...messages, message])
    setNewMessage("")
  }

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
  }

  return (
    <div className="flex h-[600px] flex-col">
      <div className="flex items-center justify-between border-b p-4">
        <div className="flex items-center gap-2">
          <h3 className="font-semibold">Friend Zone</h3>
          <div className="rounded-full bg-green-500 px-2 py-0.5 text-xs text-white">4 online</div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        <div className="flex flex-col gap-4">
          {messages.map((message) => (
            <div key={message.id} className={cn("flex gap-3", message.isCurrentUser && "flex-row-reverse")}>
              <Avatar>
                <AvatarFallback>{message.avatar}</AvatarFallback>
              </Avatar>
              <div
                className={cn(
                  "max-w-[80%] rounded-lg px-4 py-2",
                  message.isCurrentUser ? "bg-primary text-primary-foreground" : "bg-muted",
                )}
              >
                <div className="mb-1 flex items-center gap-2">
                  <span className="font-medium">{message.sender}</span>
                  <span className="text-xs opacity-70">{formatTime(message.timestamp)}</span>
                </div>
                <p>{message.text}</p>
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>
      </div>

      <div className="border-t p-4">
        <div className="flex gap-2">
          <Button variant="outline" size="icon" className="shrink-0">
            <Smile className="h-5 w-5" />
          </Button>
          <Input
            placeholder="Type a message..."
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") sendMessage()
            }}
          />
          <Button onClick={sendMessage} size="icon" className="shrink-0">
            <Send className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </div>
  )
}

