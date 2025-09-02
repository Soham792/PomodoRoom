"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { PomodoroTimer } from "@/components/pomodoro-timer"
import { TaskManager } from "@/components/task-manager"
import { FriendZoneChat } from "@/components/friend-zone-chat"
import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardNav } from "@/components/dashboard-nav"
import { StudyRoomsList } from "@/components/study-rooms-list"
import { ActiveRoom } from "@/components/active-room"
import { RewardsPanel } from "@/components/rewards-panel"
import { CreateRoomModal } from "@/components/create-room-modal"
import { UserProfile } from "@/components/user-profile"
import { Plus, Users, Shuffle, Loader2 } from "lucide-react"
import { useSearchParams } from "next/navigation"

export default function DashboardPage() {
  const searchParams = useSearchParams()
  const tabParam = searchParams.get("tab")

  const [activeTab, setActiveTab] = useState("study")
  const [activeRoom, setActiveRoom] = useState<string | null>(null)
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [showProfile, setShowProfile] = useState(false)

  // Set active tab based on URL parameter
  useEffect(() => {
    if (tabParam && ["study", "tasks", "chat", "rewards", "profile"].includes(tabParam)) {
      setActiveTab(tabParam)
      if (tabParam === "profile") {
        setShowProfile(true)
      }
    }
  }, [tabParam])

  // Simulate loading state
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1000)
    return () => clearTimeout(timer)
  }, [])

  const handleJoinGoogleMeet = (link: string) => {
    window.open(link, "_blank")
  }

  const handleJoinRandomRoom = () => {
    setIsLoading(true)
    // Simulate finding a random room
    setTimeout(() => {
      const randomRoomId = Math.floor(Math.random() * 4) + 1
      setActiveRoom(`room${randomRoomId}`)
      setIsLoading(false)
    }, 1500)
  }

  if (showProfile) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-background to-muted">
        <DashboardHeader />
        <div className="container mx-auto px-4 py-6">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <DashboardNav activeItem="profile" />
            </div>
            <div className="lg:col-span-9">
              <UserProfile onBack={() => setShowProfile(false)} />
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted">
      <DashboardHeader />
      <div className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <DashboardNav activeItem={activeTab} />
          </div>
          <div className="lg:col-span-9">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="study">Study Rooms</TabsTrigger>
                <TabsTrigger value="tasks">Tasks</TabsTrigger>
                <TabsTrigger value="chat" onClick={() => (window.location.href = "/dashboard/friend-zone")}>
                  Friend Zone
                </TabsTrigger>
                <TabsTrigger value="rewards">Rewards</TabsTrigger>
              </TabsList>
              <TabsContent value="study" className="mt-6">
                {isLoading ? (
                  <div className="flex h-[400px] flex-col items-center justify-center">
                    <Loader2 className="mb-4 h-10 w-10 animate-spin text-primary" />
                    <p className="text-muted-foreground">Loading study rooms...</p>
                  </div>
                ) : activeRoom ? (
                  <ActiveRoom roomId={activeRoom} onLeave={() => setActiveRoom(null)} />
                ) : (
                  <>
                    <div className="mb-6">
                      <h2 className="text-2xl font-bold">Study Rooms</h2>
                      <p className="mt-1 text-muted-foreground">
                        Join an existing room or create your own to study with others
                      </p>
                    </div>

                    <div className="mb-8 grid gap-4 sm:grid-cols-2">
                      <Card className="backdrop-blur-sm transition-all hover:shadow-md dark:bg-card/50">
                        <CardContent className="flex flex-col items-center justify-center p-6">
                          <div className="mb-4 rounded-full bg-primary/10 p-4 text-primary">
                            <Plus className="h-8 w-8" />
                          </div>
                          <h3 className="mb-2 text-center text-lg font-semibold">Create a Study Room</h3>
                          <p className="mb-4 text-center text-sm text-muted-foreground">
                            Generate a Google Meet link and invite others to join
                          </p>
                          <Button onClick={() => setIsCreateModalOpen(true)} className="w-full">
                            Create Room
                          </Button>
                        </CardContent>
                      </Card>

                      <Card className="backdrop-blur-sm transition-all hover:shadow-md dark:bg-card/50">
                        <CardContent className="flex flex-col items-center justify-center p-6">
                          <div className="mb-4 rounded-full bg-primary/10 p-4 text-primary">
                            <Shuffle className="h-8 w-8" />
                          </div>
                          <h3 className="mb-2 text-center text-lg font-semibold">Join Random Room</h3>
                          <p className="mb-4 text-center text-sm text-muted-foreground">
                            Connect with strangers for a focused study session
                          </p>
                          <Button
                            onClick={handleJoinRandomRoom}
                            variant="outline"
                            className="w-full"
                            disabled={isLoading}
                          >
                            {isLoading ? (
                              <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Finding a room...
                              </>
                            ) : (
                              "Find Random Room"
                            )}
                          </Button>
                        </CardContent>
                      </Card>
                    </div>

                    <div className="mb-4 flex items-center justify-between">
                      <h3 className="text-lg font-semibold">Active Study Rooms</h3>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Users className="h-4 w-4" />
                        <span>24 people studying now</span>
                      </div>
                    </div>

                    <StudyRoomsList onJoinRoom={setActiveRoom} onJoinGoogleMeet={handleJoinGoogleMeet} />

                    <CreateRoomModal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} />
                  </>
                )}
              </TabsContent>
              <TabsContent value="tasks" className="mt-6">
                <div className="mb-6">
                  <h2 className="text-2xl font-bold">Task Manager</h2>
                  <p className="mt-1 text-muted-foreground">Organize your tasks and track your progress</p>
                </div>
                <div className="grid gap-6 md:grid-cols-2">
                  <Card className="backdrop-blur-sm transition-all hover:shadow-md dark:bg-card/50">
                    <CardHeader>
                      <CardTitle>Pomodoro Timer</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <PomodoroTimer />
                    </CardContent>
                  </Card>
                  <Card className="backdrop-blur-sm transition-all hover:shadow-md dark:bg-card/50">
                    <CardHeader>
                      <CardTitle>Your Tasks</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <TaskManager />
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
              <TabsContent value="chat" className="mt-6">
                <div className="mb-6">
                  <h2 className="text-2xl font-bold">Friend Zone</h2>
                  <p className="mt-1 text-muted-foreground">Connect with your study buddies</p>
                </div>
                <Card className="backdrop-blur-sm transition-all hover:shadow-md dark:bg-card/50">
                  <CardContent className="p-0">
                    <FriendZoneChat />
                  </CardContent>
                </Card>
              </TabsContent>
              <TabsContent value="rewards" className="mt-6">
                <div className="mb-6">
                  <h2 className="text-2xl font-bold">Rewards</h2>
                  <p className="mt-1 text-muted-foreground">
                    Earn points and redeem rewards for your study achievements
                  </p>
                </div>
                <RewardsPanel />
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  )
}

