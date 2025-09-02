"use client"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface CurrencySelectorProps {
  selectedCurrency: string
  onCurrencyChange: (currency: string) => void
  className?: string
}

export function CurrencySelector({ selectedCurrency, onCurrencyChange, className }: CurrencySelectorProps) {
  const currencies = [
    { code: "INR", symbol: "₹", name: "Indian Rupee" },
    { code: "EUR", symbol: "€", name: "Euro" },
    { code: "USD", symbol: "$", name: "US Dollar" },
  ]

  return (
    <div className={cn("inline-flex items-center rounded-md border p-1", className)}>
      {currencies.map((currency) => (
        <Button
          key={currency.code}
          variant="ghost"
          size="sm"
          className={cn("rounded-sm", selectedCurrency === currency.code && "bg-primary text-primary-foreground")}
          onClick={() => onCurrencyChange(currency.code)}
        >
          {currency.symbol} {currency.code}
        </Button>
      ))}
    </div>
  )
}

