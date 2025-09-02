"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { PricingFeature } from "./pricing-feature"

interface PriceCardProps {
  tier: "free" | "pro" | "teams"
  name: string
  price: string
  currencySymbol: string
  description: string
  features: string[]
  popular?: boolean
  recommended?: boolean
  ctaText: string
  ctaLink: string
  ctaVariant?: "default" | "outline" | "secondary"
  theme?: "light" | "dark"
}

export function PriceCard({
  tier,
  name,
  price,
  currencySymbol,
  description,
  features,
  popular = false,
  recommended = false,
  ctaText,
  ctaLink,
  ctaVariant = "default",
  theme = "light",
}: PriceCardProps) {
  const isDark = theme === "dark"

  return (
    <div
      className={`rounded-xl border ${
        isDark
          ? "bg-primary text-primary-foreground shadow-md"
          : "bg-card shadow-sm backdrop-blur-sm transition-all hover:shadow-md dark:bg-card/50"
      } p-8`}
    >
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-2xl font-bold">{name}</h2>
        {popular && (
          <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">Popular</span>
        )}
        {recommended && (
          <span className="rounded-full bg-background/20 px-3 py-1 text-xs font-medium">Recommended</span>
        )}
      </div>
      <div className="mb-6">
        <span className="text-4xl font-bold">
          {currencySymbol}
          {price}
        </span>
        <span className={isDark ? "opacity-80" : "text-muted-foreground"}>/month</span>
      </div>
      <p className={`mb-6 ${isDark ? "opacity-80" : "text-muted-foreground"}`}>{description}</p>
      <ul className="mb-8 space-y-3">
        {features.map((feature, index) => (
          <PricingFeature key={index} theme={theme}>
            {feature}
          </PricingFeature>
        ))}
      </ul>
      <Button asChild variant={ctaVariant} className="w-full">
        <Link href={ctaLink}>{ctaText}</Link>
      </Button>
    </div>
  )
}

