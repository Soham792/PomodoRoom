"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { MainNav } from "@/components/main-nav"
import { ThemeToggle } from "@/components/theme-toggle"
import { Loader2 } from "lucide-react"
import { CurrencySelector } from "./currency-selector"
import { PriceCard } from "./price-card"

// Base prices in USD
const BASE_PRICES = {
  pro: 9.99,
  teams: 19.99,
}

// Currency symbols
const CURRENCY_SYMBOLS = {
  USD: "$",
  EUR: "€",
  INR: "₹",
}

// Features for each plan
const FEATURES = {
  free: [
    "Basic Pomodoro timer",
    "Join up to 5 study rooms",
    "Basic task management",
    "Friend Zone chat",
    "Limited rewards system",
  ],
  pro: [
    "Advanced Pomodoro timer",
    "Unlimited study rooms",
    "Create Google Meet rooms",
    "Advanced task management",
    "Priority in random matching",
    "Full rewards system",
    "Productivity analytics",
  ],
  teams: [
    "Everything in Pro",
    "Up to 20 team members",
    "Team analytics dashboard",
    "Private team rooms",
    "Shared task management",
    "Team leaderboards",
    "Priority support",
  ],
}

export default function PricingPage() {
  const [currency, setCurrency] = useState<"USD" | "EUR" | "INR">("USD")
  const [exchangeRates, setExchangeRates] = useState<{ [key: string]: number }>({
    USD: 1,
    EUR: 0.92,
    INR: 83.12,
  })
  const [isLoading, setIsLoading] = useState(true)

  // Fetch exchange rates on component mount
  useEffect(() => {
    const fetchExchangeRates = async () => {
      setIsLoading(true)
      try {
        // In a real app, you would fetch from an API like:
        // const response = await fetch('https://api.exchangerate-api.com/v4/latest/USD')
        // const data = await response.json()
        // setExchangeRates(data.rates)

        // For this example, we'll use hardcoded rates
        setExchangeRates({
          USD: 1,
          EUR: 0.92,
          INR: 20.00,
        })

        // Simulate API delay
        setTimeout(() => {
          setIsLoading(false)
        }, 800)
      } catch (error) {
        console.error("Failed to fetch exchange rates:", error)
        setIsLoading(false)
      }
    }

    fetchExchangeRates()
  }, [])

  // Convert price to selected currency
  const convertPrice = (priceUSD: number): string => {
    const convertedPrice = priceUSD * exchangeRates[currency]

    // Format based on currency
    if (currency === "INR") {
      return Math.round(convertedPrice).toString() // No decimals for INR
    } else {
      return convertedPrice.toFixed(2) // 2 decimal places for USD and EUR
    }
  }

  // Handle currency change
  const handleCurrencyChange = (value: string) => {
    setCurrency(value as "USD" | "EUR" | "INR")
  }

  // Calculate prices
  const proPrice = convertPrice(BASE_PRICES.pro)
  const teamsPrice = convertPrice(BASE_PRICES.teams)

  // Calculate student discount prices (20% off)
  const studentProPrice = convertPrice(BASE_PRICES.pro * 0.8)
  const studentTeamsPrice = convertPrice(BASE_PRICES.teams * 0.8)

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted">
      <header className="container mx-auto py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 transition-transform hover:scale-105">
            <div className="h-8 w-8 rounded-full bg-primary"></div>
            <span className="text-xl font-bold">PomodoRoom</span>
          </Link>
          <div className="hidden md:block">
            <MainNav />
          </div>
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <Button asChild variant="outline">
              <Link href="/login">Login</Link>
            </Button>
            <Button asChild>
              <Link href="/signup">Sign Up</Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-16">
        <div className="mb-16 text-center">
          <h1 className="mb-4 text-4xl font-bold tracking-tight md:text-6xl">
            Simple, transparent <span className="text-primary">pricing</span>
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Choose the plan that works best for you and your study goals.
          </p>
        </div>

        <div className="mb-8 flex justify-center">
          <div className="flex flex-col items-center gap-2">
            <p className="text-sm text-muted-foreground">Select your currency</p>
            <CurrencySelector selectedCurrency={currency} onCurrencyChange={handleCurrencyChange} />
          </div>
        </div>

        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-12 gap-4">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <p className="text-muted-foreground">Loading current exchange rates...</p>
          </div>
        ) : (
          <div className="grid gap-8 md:grid-cols-3">
            <PriceCard
              tier="free"
              name="Free"
              price="0"
              currencySymbol={CURRENCY_SYMBOLS[currency]}
              description="Perfect for casual students who want to improve their study habits."
              features={FEATURES.free}
              popular={true}
              ctaText="Get Started"
              ctaLink="/signup"
            />

            <PriceCard
              tier="pro"
              name="Pro"
              price={proPrice}
              currencySymbol={CURRENCY_SYMBOLS[currency]}
              description="For dedicated students who want to maximize their productivity."
              features={FEATURES.pro}
              recommended={true}
              ctaText="Upgrade to Pro"
              ctaLink="/signup?plan=pro"
              ctaVariant="secondary"
              theme="dark"
            />

            <PriceCard
              tier="teams"
              name="Teams"
              price={teamsPrice}
              currencySymbol={CURRENCY_SYMBOLS[currency]}
              description="Ideal for study groups, clubs, or small classes working together."
              features={FEATURES.teams}
              ctaText="Contact Sales"
              ctaLink="/signup?plan=teams"
              ctaVariant="outline"
            />
          </div>
        )}

        <div className="mt-4 text-center text-sm text-muted-foreground">
          *All prices are shown in {currency}. Prices include applicable taxes.
        </div>

        <div className="mt-24 rounded-xl bg-card p-8 text-center shadow-lg backdrop-blur-sm dark:bg-card/50">
          <h2 className="mb-4 text-3xl font-bold">Frequently Asked Questions</h2>
          <div className="mx-auto mt-8 grid max-w-4xl gap-6 md:grid-cols-2">
            <FaqItem
              question="Can I cancel my subscription anytime?"
              answer="Yes, you can cancel your subscription at any time. Your access will continue until the end of your billing period."
            />
            <FaqItem
              question="Is there a student discount?"
              answer={`Yes! Students with a valid .edu email address can get 20% off any paid plan. That's just ${CURRENCY_SYMBOLS[currency]}${studentProPrice}/month for Pro and ${CURRENCY_SYMBOLS[currency]}${studentTeamsPrice}/month for Teams. Contact our support team after signing up.`}
            />
            <FaqItem
              question="Can I switch between plans?"
              answer="You can upgrade or downgrade your plan at any time. Changes will take effect on your next billing cycle."
            />
            <FaqItem
              question="Do you offer a free trial for paid plans?"
              answer="Yes, we offer a 14-day free trial for both Pro and Teams plans so you can experience all features before committing."
            />
          </div>
        </div>
      </main>

      <footer className="border-t bg-background py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <div className="flex items-center gap-2">
              <div className="h-6 w-6 rounded-full bg-primary"></div>
              <span className="font-bold">PomodoRoom</span>
            </div>
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} PomodoRoom. All rights reserved.
            </p>
            <div className="flex gap-4">
              <Link href="#" className="text-muted-foreground hover:text-foreground">
                Terms
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-foreground">
                Privacy
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-foreground">
                Contact
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

function FaqItem({ question, answer }: { question: string; answer: string }) {
  return (
    <div className="rounded-lg border p-4 text-left">
      <h3 className="mb-2 font-semibold">{question}</h3>
      <p className="text-sm text-muted-foreground">{answer}</p>
    </div>
  )
}

