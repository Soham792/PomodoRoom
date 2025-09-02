"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { MainNav } from "@/components/main-nav"
import { ThemeToggle } from "@/components/theme-toggle"
import { Avatar, AvatarImage } from "@/components/ui/avatar"

export default function AboutPage() {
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
            About <span className="text-primary">PomodoRoom</span>
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Our mission is to help students and professionals achieve their goals through focused study and collaboration.
          </p>
        </div>

        <div className="mb-24 grid gap-16 md:grid-cols-2">
          <div>
            <h2 className="mb-6 text-3xl font-bold">Our Story</h2>
            <div className="space-y-4 text-lg">
              <p>
                PomodoRoom was born out of a simple observation: studying alone can be isolating and demotivating,
                especially during remote learning.
              </p>
              <p>
                Made by Soham.S.Marathe
              </p>
              <p>
                What started as a small project to help friends stay connected during exam season has grown into a
                platform used by thousands of students and professionals worldwide.
              </p>
              <p>
                Today, our team is dedicated to continuously improving PomodoRoom with new features and integrations
                that make studying more effective and enjoyable.
              </p>
            </div>
          </div>
          <div className="flex items-center justify-center">
            <div className="overflow-hidden rounded-xl bg-muted shadow-lg">
              <video
                src="/about.mp4"
                autoPlay
                loop
                muted
                playsInline
                controls={false}
                className="h-full w-full object-cover"
                style={{ pointerEvents: "none" }}
              />
            </div>
          </div>
        </div>

        <div className="mb-24">
          <h2 className="mb-12 text-center text-3xl font-bold">Our Values</h2>
          <div className="grid gap-8 md:grid-cols-3">
            <ValueCard
              title="Focus & Productivity"
              description="We believe in the power of focused work sessions to achieve meaningful progress and combat procrastination."
            />
            <ValueCard
              title="Community & Collaboration"
              description="Learning is more effective and enjoyable when done together. We foster a supportive community of like-minded individuals."
            />
            <ValueCard
              title="Accessibility & Inclusion"
              description="We're committed to making productivity tools accessible to everyone, regardless of background or circumstances."
            />
          </div>
        </div>

        <div className="mb-24">
          <h2 className="mb-12 text-center text-3xl font-bold">Meet Our Team</h2>
          <div className="flex flex-col items-center">
            <Avatar className="mb-4 h-32 w-32">
              <AvatarImage
                src="/profile.jpg"
                alt="Soham.S.Marathe"
                className="h-32 w-32 rounded-full object-cover"
              />
            </Avatar>
            <h3 className="mb-1 font-semibold text-2xl">Soham.S.Marathe</h3>
            <p className="text-md text-muted-foreground">Developer</p>
          </div>
        </div>

        <div className="rounded-xl bg-card p-8 text-center shadow-lg backdrop-blur-sm dark:bg-card/50">
          <h2 className="mb-4 text-3xl font-bold">Join Our Journey</h2>
          <p className="mx-auto mb-8 max-w-2xl text-muted-foreground">
            We're always looking for passionate individuals to join our team and help us make PomodoRoom even better.
          </p>
          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/careers">View Open Positions</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/contact">Contact Us</Link>
            </Button>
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

function ValueCard({ title, description }: { title: string; description: string }) {
  return (
    <div className="rounded-xl border bg-card p-6 shadow-sm backdrop-blur-sm transition-all hover:shadow-md dark:bg-card/50">
      <h3 className="mb-3 text-xl font-bold">{title}</h3>
      <p className="text-muted-foreground">{description}</p>
    </div>
  )
}
