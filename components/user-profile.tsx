"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ArrowLeft, Camera, Save, User, Lock, Bell, Shield, Clock } from "lucide-react"
import { Switch } from "@/components/ui/switch"
import { Progress } from "@/components/ui/progress"

interface UserProfileProps {
  onBack: () => void
}

export function UserProfile({ onBack }: UserProfileProps) {
  const [activeTab, setActiveTab] = useState("general")
  const [isEditing, setIsEditing] = useState(false)
  const [userData, setUserData] = useState({
    name: "Soham Marathe",
    email: "xyz@gmail.com",
    bio: "Electronics & Computer Science student passionate about productivity and learning new things.",
    timezone: "America/New_York",
    notifications: {
      email: true,
      push: true,
      studyReminders: true,
      friendRequests: true,
      achievements: true,
    },
    privacy: {
      showOnlineStatus: true,
      allowFriendRequests: true,
      showStudyStats: true,
    },
  })

  const handleSaveProfile = () => {
    setIsEditing(false)
    // In a real app, this would save to a backend
  }

  const handleInputChange = (field: string, value: string) => {
    setUserData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const handleNotificationChange = (field: string, value: boolean) => {
    setUserData((prev) => ({
      ...prev,
      notifications: {
        ...prev.notifications,
        [field]: value,
      },
    }))
  }

  const handlePrivacyChange = (field: string, value: boolean) => {
    setUserData((prev) => ({
      ...prev,
      privacy: {
        ...prev.privacy,
        [field]: value,
      },
    }))
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="outline" size="icon" onClick={onBack}>
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <h1 className="text-2xl font-bold">Account Settings</h1>
      </div>

      <div className="grid gap-6 md:grid-cols-12">
        <Card className="md:col-span-4">
          <CardContent className="flex flex-col items-center justify-center p-6">
            <div className="relative mb-4">
              <Avatar className="h-24 w-24">
                <AvatarImage src="/placeholder.svg?height=96&width=96" alt="Profile" />
                <AvatarFallback className="text-2xl">JD</AvatarFallback>
              </Avatar>
              <Button size="icon" variant="secondary" className="absolute -bottom-2 -right-2 h-8 w-8 rounded-full">
                <Camera className="h-4 w-4" />
              </Button>
            </div>
            <h2 className="text-xl font-semibold">{userData.name}</h2>
            <p className="text-sm text-muted-foreground">{userData.email}</p>

            <div className="mt-6 w-full space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Study Streak</span>
                  <span className="text-sm text-muted-foreground">5 days</span>
                </div>
                <Progress value={50} className="h-2" />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Level Progress</span>
                  <span className="text-sm text-muted-foreground">Gold (750/1000)</span>
                </div>
                <Progress value={75} className="h-2" />
              </div>

              <div className="rounded-lg border bg-muted/50 p-4">
                <h3 className="mb-2 text-sm font-medium">Total Study Time</h3>
                <p className="text-2xl font-bold">124h 35m</p>
                <p className="text-xs text-muted-foreground">Since joining PomodoRoom</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="md:col-span-8">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="general">General</TabsTrigger>
              <TabsTrigger value="notifications">Notifications</TabsTrigger>
              <TabsTrigger value="privacy">Privacy</TabsTrigger>
            </TabsList>

            <TabsContent value="general" className="mt-6 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <User className="h-5 w-5" />
                    Profile Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name</Label>
                      <Input
                        id="name"
                        value={userData.name}
                        onChange={(e) => handleInputChange("name", e.target.value)}
                        disabled={!isEditing}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        value={userData.email}
                        onChange={(e) => handleInputChange("email", e.target.value)}
                        disabled={!isEditing}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="bio">Bio</Label>
                      <Input
                        id="bio"
                        value={userData.bio}
                        onChange={(e) => handleInputChange("bio", e.target.value)}
                        disabled={!isEditing}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="timezone">Timezone</Label>
                      <Input
                        id="timezone"
                        value={userData.timezone}
                        onChange={(e) => handleInputChange("timezone", e.target.value)}
                        disabled={!isEditing}
                      />
                    </div>
                  </div>

                  <div className="flex justify-end">
                    {isEditing ? (
                      <Button onClick={handleSaveProfile} className="gap-2">
                        <Save className="h-4 w-4" />
                        Save Changes
                      </Button>
                    ) : (
                      <Button onClick={() => setIsEditing(true)} variant="outline">
                        Edit Profile
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Lock className="h-5 w-5" />
                    Password
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="current-password">Current Password</Label>
                      <Input id="current-password" type="password" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="new-password">New Password</Label>
                      <Input id="new-password" type="password" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="confirm-password">Confirm New Password</Label>
                      <Input id="confirm-password" type="password" />
                    </div>
                    <div className="flex justify-end">
                      <Button variant="outline">Change Password</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="notifications" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Bell className="h-5 w-5" />
                    Notification Preferences
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <h3 className="text-sm font-medium">Notification Channels</h3>
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label htmlFor="email-notifications">Email Notifications</Label>
                        <p className="text-xs text-muted-foreground">Receive notifications via email</p>
                      </div>
                      <Switch
                        id="email-notifications"
                        checked={userData.notifications.email}
                        onCheckedChange={(checked) => handleNotificationChange("email", checked)}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label htmlFor="push-notifications">Push Notifications</Label>
                        <p className="text-xs text-muted-foreground">Receive notifications in your browser</p>
                      </div>
                      <Switch
                        id="push-notifications"
                        checked={userData.notifications.push}
                        onCheckedChange={(checked) => handleNotificationChange("push", checked)}
                      />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-sm font-medium">Notification Types</h3>
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label htmlFor="study-reminders">Study Reminders</Label>
                        <p className="text-xs text-muted-foreground">Get reminded about scheduled study sessions</p>
                      </div>
                      <Switch
                        id="study-reminders"
                        checked={userData.notifications.studyReminders}
                        onCheckedChange={(checked) => handleNotificationChange("studyReminders", checked)}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label htmlFor="friend-requests">Friend Requests</Label>
                        <p className="text-xs text-muted-foreground">Get notified about new friend requests</p>
                      </div>
                      <Switch
                        id="friend-requests"
                        checked={userData.notifications.friendRequests}
                        onCheckedChange={(checked) => handleNotificationChange("friendRequests", checked)}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label htmlFor="achievements">Achievements</Label>
                        <p className="text-xs text-muted-foreground">Get notified when you earn achievements</p>
                      </div>
                      <Switch
                        id="achievements"
                        checked={userData.notifications.achievements}
                        onCheckedChange={(checked) => handleNotificationChange("achievements", checked)}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="privacy" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="h-5 w-5" />
                    Privacy Settings
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label htmlFor="online-status">Show Online Status</Label>
                        <p className="text-xs text-muted-foreground">Let others see when you're online</p>
                      </div>
                      <Switch
                        id="online-status"
                        checked={userData.privacy.showOnlineStatus}
                        onCheckedChange={(checked) => handlePrivacyChange("showOnlineStatus", checked)}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label htmlFor="friend-requests">Allow Friend Requests</Label>
                        <p className="text-xs text-muted-foreground">Let others send you friend requests</p>
                      </div>
                      <Switch
                        id="friend-requests"
                        checked={userData.privacy.allowFriendRequests}
                        onCheckedChange={(checked) => handlePrivacyChange("allowFriendRequests", checked)}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label htmlFor="study-stats">Show Study Statistics</Label>
                        <p className="text-xs text-muted-foreground">Let others see your study statistics</p>
                      </div>
                      <Switch
                        id="study-stats"
                        checked={userData.privacy.showStudyStats}
                        onCheckedChange={(checked) => handlePrivacyChange("showStudyStats", checked)}
                      />
                    </div>
                  </div>

                  <div className="rounded-lg border bg-muted/50 p-4">
                    <h3 className="mb-2 flex items-center gap-2 text-sm font-medium">
                      <Clock className="h-4 w-4" />
                      Account Data
                    </h3>
                    <p className="mb-4 text-sm text-muted-foreground">
                      You can download all your data or delete your account permanently.
                    </p>
                    <div className="flex flex-col gap-2 sm:flex-row">
                      <Button variant="outline" size="sm">
                        Download My Data
                      </Button>
                      <Button variant="destructive" size="sm">
                        Delete Account
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}

