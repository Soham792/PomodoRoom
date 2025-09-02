import type React from "react"
import { Check } from "lucide-react"

interface PricingFeatureProps {
  children: React.ReactNode
  theme?: "light" | "dark"
}

export function PricingFeature({ children, theme = "light" }: PricingFeatureProps) {
  return (
    <li className="flex items-center gap-2">
      <div className={`rounded-full ${theme === "dark" ? "bg-background/20" : "bg-primary/10"} p-1`}>
        <Check className={`h-4 w-4 ${theme === "dark" ? "text-primary-foreground" : "text-primary"}`} />
      </div>
      <span>{children}</span>
    </li>
  )
}

