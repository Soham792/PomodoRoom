"use client"

import { Button } from "@/components/ui/button"
import { User, Bell, Palette, Lock, Link2 } from "lucide-react"

interface SettingsNavProps {
  activeTab: string
  setActiveTab: (tab: string) => void
}

export function SettingsNav({ activeTab, setActiveTab }: SettingsNavProps) {
  return (
    <div className="flex flex-col space-y-1">
      <Button
        variant={activeTab === "account" ? "default" : "ghost"}
        className="justify-start"
        onClick={() => setActiveTab("account")}
      >
        <User className="mr-2 h-4 w-4" />
        Account
      </Button>
      <Button
        variant={activeTab === "notifications" ? "default" : "ghost"}
        className="justify-start"
        onClick={() => setActiveTab("notifications")}
      >
        <Bell className="mr-2 h-4 w-4" />
        Notifications
      </Button>
      <Button
        variant={activeTab === "appearance" ? "default" : "ghost"}
        className="justify-start"
        onClick={() => setActiveTab("appearance")}
      >
        <Palette className="mr-2 h-4 w-4" />
        Appearance
      </Button>
      <Button
        variant={activeTab === "privacy" ? "default" : "ghost"}
        className="justify-start"
        onClick={() => setActiveTab("privacy")}
      >
        <Lock className="mr-2 h-4 w-4" />
        Privacy
      </Button>
      <Button
        variant={activeTab === "integrations" ? "default" : "ghost"}
        className="justify-start"
        onClick={() => setActiveTab("integrations")}
      >
        <Link2 className="mr-2 h-4 w-4" />
        Integrations
      </Button>
    </div>
  )
}

