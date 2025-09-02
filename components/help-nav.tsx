"use client"

import { Button } from "@/components/ui/button"
import { BookOpen, HelpCircle, AlertTriangle, MessageSquare, MessageCircle } from "lucide-react"

interface HelpNavProps {
  activeTab: string
  setActiveTab: (tab: string) => void
}

export function HelpNav({ activeTab, setActiveTab }: HelpNavProps) {
  return (
    <div className="flex flex-col space-y-1">
      <Button
        variant={activeTab === "guides" ? "default" : "ghost"}
        className="justify-start"
        onClick={() => setActiveTab("guides")}
      >
        <BookOpen className="mr-2 h-4 w-4" />
        Guides
      </Button>
      <Button
        variant={activeTab === "faq" ? "default" : "ghost"}
        className="justify-start"
        onClick={() => setActiveTab("faq")}
      >
        <HelpCircle className="mr-2 h-4 w-4" />
        FAQ
      </Button>
      <Button
        variant={activeTab === "troubleshooting" ? "default" : "ghost"}
        className="justify-start"
        onClick={() => setActiveTab("troubleshooting")}
      >
        <AlertTriangle className="mr-2 h-4 w-4" />
        Troubleshooting
      </Button>
      <Button
        variant={activeTab === "contact" ? "default" : "ghost"}
        className="justify-start"
        onClick={() => setActiveTab("contact")}
      >
        <MessageSquare className="mr-2 h-4 w-4" />
        Contact Us
      </Button>
      <Button
        variant={activeTab === "feedback" ? "default" : "ghost"}
        className="justify-start"
        onClick={() => setActiveTab("feedback")}
      >
        <MessageCircle className="mr-2 h-4 w-4" />
        Feedback
      </Button>
    </div>
  )
}

