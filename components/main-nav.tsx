import Link from "next/link"

export function MainNav() {
  return (
    <nav className="flex items-center gap-6">
      <Link href="/" className="text-sm font-medium transition-colors hover:text-primary">
        Home
      </Link>
      <Link href="/features" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
        Features
      </Link>
      <Link href="/pricing" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
        Pricing
      </Link>
      <Link href="/about" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
        About
      </Link>
    </nav>
  )
}

