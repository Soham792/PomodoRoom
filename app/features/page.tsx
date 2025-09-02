"use client"

import type React from "react"
import { useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { MainNav } from "@/components/main-nav"
import { ThemeToggle } from "@/components/theme-toggle"
import { Clock, Users, CheckSquare, MessageSquare, Gift, Video, Zap } from "lucide-react"

export default function FeaturesPage() {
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
            Features that <span className="text-primary">boost productivity</span>
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            PomodoRoom combines the best productivity techniques with social learning to help you achieve more.
          </p>
        </div>

        <div className="grid gap-12">
          <FeatureSection
            title="Virtual Study Rooms"
            description="Connect with friends or strangers in virtual study rooms. Share Google Meet links or join random rooms to find study partners with similar interests."
            icon={<Users className="h-12 w-12" />}
            imageUrl="/Gemini_Generated_Image_8co7qn8co7qn8co7.png"
            reverse={false}
          />

          <FeatureSection
            title="Pomodoro Timer"
            description="Stay focused with our customizable Pomodoro timer. Set work and break intervals that suit your study style and track your progress over time."
            icon={<Clock className="h-12 w-12" />}
            imageUrl="/Pomodoro_Timer_Video_Generation.mp4"
            reverse={true}
            isVideo={true}
          />

          <FeatureSection
            title="Task Manager"
            description="Organize your tasks, set priorities, and track your progress. Break down large projects into manageable chunks and celebrate each completion."
            icon={<CheckSquare className="h-12 w-12" />}
            imageUrl="/Gemini_Generated_Image_17onov17onov17on.png"
            reverse={false}
          />

          <FeatureSection
            title="Friend Zone Chat"
            description="Connect with your study buddies through real-time chat. Share resources, ask questions, and motivate each other during breaks."
            icon={<MessageSquare className="h-12 w-12" />}
            imageUrl="/Friendzone_Chat_Video_Generation.mp4"
            reverse={true}
            isVideo={true}
          />

          <FeatureSection
            title="Google Meet Integration"
            description="Create study rooms with Google Meet integration for face-to-face collaboration. Share screens, discuss problems, and learn together in real-time."
            icon={<Video className="h-12 w-12" />}
            imageUrl="/meet.png"
            reverse={false}
          />

          <FeatureSection
            title="Rewards System"
            description="Earn points for completed study sessions and redeem them for vouchers and perks. Gamify your learning experience and stay motivated."
            icon={<Gift className="h-12 w-12" />}
            imageUrl="/Rewards.png"
            reverse={true}
          />
        </div>

        <div className="mt-24 rounded-xl bg-card p-8 text-center shadow-lg backdrop-blur-sm dark:bg-card/50">
          <div className="mb-6 inline-flex rounded-full bg-primary/10 p-4 text-primary">
            <Zap className="h-8 w-8" />
          </div>
          <h2 className="mb-4 text-3xl font-bold">Ready to boost your productivity?</h2>
          <p className="mx-auto mb-8 max-w-2xl text-muted-foreground">
            Join thousands of students who are already using PomodoRoom to achieve their academic goals.
          </p>
          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/signup">Get Started for Free</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/dashboard">Try Demo</Link>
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

function FeatureSection({
  title,
  description,
  icon,
  imageUrl,
  reverse,
  isVideo = false,
}: {
  title: string
  description: string
  icon: React.ReactNode
  imageUrl: string
  reverse: boolean
  isVideo?: boolean
}) {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    if (isVideo && videoRef.current) {
      const handlePlay = (entries: IntersectionObserverEntry[]) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            videoRef.current?.play()
          } else {
            videoRef.current?.pause()
          }
        })
      }

      const observer = new window.IntersectionObserver(handlePlay, { threshold: 0.5 })
      observer.observe(videoRef.current as Element)
      return () => observer.disconnect()
    }
  }, [isVideo])

  return (
    <div className={`flex flex-col gap-8 md:flex-row ${reverse ? "md:flex-row-reverse" : ""}`}>
      <div className="flex flex-col justify-center md:w-1/2">
        <div className="mb-4 inline-flex rounded-full bg-primary/10 p-3 text-primary">{icon}</div>
        <h2 className="mb-4 text-3xl font-bold">{title}</h2>
        <p className="text-lg text-muted-foreground">{description}</p>
      </div>
      <div className="md:w-1/2">
        <div className="overflow-hidden rounded-xl bg-muted shadow-lg">
          {isVideo ? (
            <video
              ref={videoRef}
              src={imageUrl}
              muted
              autoPlay
              loop
              playsInline
              controls={false}
              className="h-full w-full object-cover"
              style={{ pointerEvents: "none" }}
            />
          ) : (
            <img
              src={imageUrl || "/placeholder.svg"}
              alt={title}
              className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
            />
          )}
        </div>
      </div>
    </div>
  )
}
