import type React from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Clock, CheckSquare, MessageSquare, Gift, BarChart, Settings, HelpCircle, User } from "lucide-react"
import { cn } from "@/lib/utils"

interface DashboardNavProps {
  activeItem?: string
}

export function DashboardNav({ activeItem }: DashboardNavProps) {
  return (
    <nav className="flex flex-col gap-1">
      <div className="mb-2 px-4 text-sm font-medium text-muted-foreground">Main</div>
      <NavItem
        href="/dashboard?tab=study"
        icon={<Clock className="h-4 w-4" />}
        label="Study Rooms"
        isActive={activeItem === "study"}
      />
      <NavItem
        href="/dashboard?tab=tasks"
        icon={<CheckSquare className="h-4 w-4" />}
        label="Task Manager"
        isActive={activeItem === "tasks"}
      />
      <NavItem
        href="/dashboard/messages"
        icon={<MessageSquare className="h-4 w-4" />}
        label="Messages"
        isActive={activeItem === "messages"}
      />
      <NavItem
        href="/dashboard/friend-zone"
        icon={<User className="h-4 w-4" />}
        label="Friend Zone"
        isActive={activeItem === "chat"}
      />
      <NavItem
        href="/dashboard?tab=rewards"
        icon={<Gift className="h-4 w-4" />}
        label="Rewards"
        isActive={activeItem === "rewards"}
      />
      <NavItem
        href="/dashboard/stats"
        icon={<BarChart className="h-4 w-4" />}
        label="Statistics"
        isActive={activeItem === "stats"}
      />

      <div className="mt-4 mb-2 px-4 text-sm font-medium text-muted-foreground">Account</div>
      <NavItem
        href="/dashboard?tab=profile"
        icon={<User className="h-4 w-4" />}
        label="Profile"
        isActive={activeItem === "profile"}
      />
      <NavItem
        href="/dashboard/settings"
        icon={<Settings className="h-4 w-4" />}
        label="Settings"
        isActive={activeItem === "settings"}
      />
      <NavItem
        href="/dashboard/help"
        icon={<HelpCircle className="h-4 w-4" />}
        label="Help & Support"
        isActive={activeItem === "help"}
      />
    </nav>
  )
}

interface NavItemProps {
  href: string
  icon: React.ReactNode
  label: string
  isActive?: boolean
}

function NavItem({ href, icon, label, isActive }: NavItemProps) {
  return (
    <Button
      variant="ghost"
      className={cn("justify-start gap-2 transition-all", isActive && "bg-muted font-medium")}
      asChild
    >
      <Link href={href}>
        {icon}
        <span>{label}</span>
      </Link>
    </Button>
  )
}

