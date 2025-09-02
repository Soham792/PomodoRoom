"use client"

import { Input } from "@/components/ui/input"

import { useState } from "react"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { Bell, Clock, MessageSquare, CheckSquare, Volume2, Vibrate } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export function NotificationSettings() {
  const [notificationSettings, setNotificationSettings] = useState({
    channels: {
      email: true,
      push: true,
      inApp: true,
    },
    types: {
      studyReminders: true,
      taskUpdates: true,
      messages: true,
      friendRequests: true,
      achievements: true,
    },
    sounds: {
      enabled: true,
      volume: 70,
      tone: "chime",
    },
    vibration: {
      enabled: true,
      pattern: "standard",
    },
    display: {
      showPreview: true,
      duration: 5,
      position: "top-right",
    },
    schedule: {
      quietHoursEnabled: false,
      quietHoursStart: "22:00",
      quietHoursEnd: "07:00",
    },
  })

  const handleChannelChange = (channel: string, value: boolean) => {
    setNotificationSettings((prev) => ({
      ...prev,
      channels: {
        ...prev.channels,
        [channel]: value,
      },
    }))
  }

  const handleTypeChange = (type: string, value: boolean) => {
    setNotificationSettings((prev) => ({
      ...prev,
      types: {
        ...prev.types,
        [type]: value,
      },
    }))
  }

  const handleSoundChange = (field: string, value: any) => {
    setNotificationSettings((prev) => ({
      ...prev,
      sounds: {
        ...prev.sounds,
        [field]: value,
      },
    }))
  }

  const handleVibrationChange = (field: string, value: any) => {
    setNotificationSettings((prev) => ({
      ...prev,
      vibration: {
        ...prev.vibration,
        [field]: value,
      },
    }))
  }

  const handleDisplayChange = (field: string, value: any) => {
    setNotificationSettings((prev) => ({
      ...prev,
      display: {
        ...prev.display,
        [field]: value,
      },
    }))
  }

  const handleScheduleChange = (field: string, value: any) => {
    setNotificationSettings((prev) => ({
      ...prev,
      schedule: {
        ...prev.schedule,
        [field]: value,
      },
    }))
  }

  const playNotificationSound = () => {
    // In a real app, this would play the selected notification sound
    console.log("Playing notification sound:", notificationSettings.sounds.tone)
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold mb-4">Notification Settings</h2>
        <p className="text-sm text-muted-foreground mb-6">Manage how and when you receive notifications</p>
      </div>

      <Tabs defaultValue="general" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="sound">Sound</TabsTrigger>
          <TabsTrigger value="display">Display</TabsTrigger>
          <TabsTrigger value="schedule">Schedule</TabsTrigger>
        </TabsList>

        <TabsContent value="general" className="space-y-6 pt-6">
          <div className="space-y-4">
            <h3 className="text-lg font-medium flex items-center gap-2">
              <Bell className="h-5 w-5 text-primary" />
              Notification Channels
            </h3>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="email-notifications">Email Notifications</Label>
                  <p className="text-xs text-muted-foreground">Receive notifications via email</p>
                </div>
                <Switch
                  id="email-notifications"
                  checked={notificationSettings.channels.email}
                  onCheckedChange={(checked) => handleChannelChange("email", checked)}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="push-notifications">Push Notifications</Label>
                  <p className="text-xs text-muted-foreground">Receive notifications in your browser</p>
                </div>
                <Switch
                  id="push-notifications"
                  checked={notificationSettings.channels.push}
                  onCheckedChange={(checked) => handleChannelChange("push", checked)}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="in-app-notifications">In-App Notifications</Label>
                  <p className="text-xs text-muted-foreground">Receive notifications within the app</p>
                </div>
                <Switch
                  id="in-app-notifications"
                  checked={notificationSettings.channels.inApp}
                  onCheckedChange={(checked) => handleChannelChange("inApp", checked)}
                />
              </div>
            </div>
          </div>

          <Separator />

          <div className="space-y-4">
            <h3 className="text-lg font-medium flex items-center gap-2">
              <Clock className="h-5 w-5 text-primary" />
              Study Reminders
            </h3>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="study-reminders">Study Session Reminders</Label>
                <p className="text-xs text-muted-foreground">Get reminded about scheduled study sessions</p>
              </div>
              <Switch
                id="study-reminders"
                checked={notificationSettings.types.studyReminders}
                onCheckedChange={(checked) => handleTypeChange("studyReminders", checked)}
              />
            </div>
          </div>

          <Separator />

          <div className="space-y-4">
            <h3 className="text-lg font-medium flex items-center gap-2">
              <CheckSquare className="h-5 w-5 text-primary" />
              Task Updates
            </h3>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="task-updates">Task Reminders & Updates</Label>
                <p className="text-xs text-muted-foreground">Get notified about task deadlines and changes</p>
              </div>
              <Switch
                id="task-updates"
                checked={notificationSettings.types.taskUpdates}
                onCheckedChange={(checked) => handleTypeChange("taskUpdates", checked)}
              />
            </div>
          </div>

          <Separator />

          <div className="space-y-4">
            <h3 className="text-lg font-medium flex items-center gap-2">
              <MessageSquare className="h-5 w-5 text-primary" />
              Messages & Social
            </h3>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="messages">Chat Messages</Label>
                <p className="text-xs text-muted-foreground">Get notified about new messages</p>
              </div>
              <Switch
                id="messages"
                checked={notificationSettings.types.messages}
                onCheckedChange={(checked) => handleTypeChange("messages", checked)}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="friend-requests">Friend Requests</Label>
                <p className="text-xs text-muted-foreground">Get notified about new friend requests</p>
              </div>
              <Switch
                id="friend-requests"
                checked={notificationSettings.types.friendRequests}
                onCheckedChange={(checked) => handleTypeChange("friendRequests", checked)}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="achievements">Achievements</Label>
                <p className="text-xs text-muted-foreground">Get notified when you earn achievements</p>
              </div>
              <Switch
                id="achievements"
                checked={notificationSettings.types.achievements}
                onCheckedChange={(checked) => handleTypeChange("achievements", checked)}
              />
            </div>
          </div>
        </TabsContent>

        <TabsContent value="sound" className="space-y-6 pt-6">
          <div className="space-y-4">
            <h3 className="text-lg font-medium flex items-center gap-2">
              <Volume2 className="h-5 w-5 text-primary" />
              Sound Settings
            </h3>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="sound-enabled">Notification Sounds</Label>
                <p className="text-xs text-muted-foreground">Play sounds for notifications</p>
              </div>
              <Switch
                id="sound-enabled"
                checked={notificationSettings.sounds.enabled}
                onCheckedChange={(checked) => handleSoundChange("enabled", checked)}
              />
            </div>

            {notificationSettings.sounds.enabled && (
              <>
                <div className="space-y-2">
                  <Label htmlFor="sound-volume">Volume</Label>
                  <div className="flex items-center gap-4">
                    <Slider
                      id="sound-volume"
                      min={0}
                      max={100}
                      step={1}
                      value={[notificationSettings.sounds.volume]}
                      onValueChange={(value) => handleSoundChange("volume", value[0])}
                      className="flex-1"
                    />
                    <span className="w-12 text-center">{notificationSettings.sounds.volume}%</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="notification-tone">Notification Tone</Label>
                    <Button variant="outline" size="sm" onClick={playNotificationSound}>
                      Test
                    </Button>
                  </div>

                  <RadioGroup
                    value={notificationSettings.sounds.tone}
                    onValueChange={(value) => handleSoundChange("tone", value)}
                    className="grid grid-cols-2 gap-2"
                  >
                    <div className="flex items-center space-x-2 rounded-md border p-2">
                      <RadioGroupItem value="chime" id="chime" />
                      <Label htmlFor="chime">Chime</Label>
                    </div>
                    <div className="flex items-center space-x-2 rounded-md border p-2">
                      <RadioGroupItem value="bell" id="bell" />
                      <Label htmlFor="bell">Bell</Label>
                    </div>
                    <div className="flex items-center space-x-2 rounded-md border p-2">
                      <RadioGroupItem value="ping" id="ping" />
                      <Label htmlFor="ping">Ping</Label>
                    </div>
                    <div className="flex items-center space-x-2 rounded-md border p-2">
                      <RadioGroupItem value="pop" id="pop" />
                      <Label htmlFor="pop">Pop</Label>
                    </div>
                  </RadioGroup>
                </div>
              </>
            )}
          </div>

          <Separator />

          <div className="space-y-4">
            <h3 className="text-lg font-medium flex items-center gap-2">
              <Vibrate className="h-5 w-5 text-primary" />
              Vibration Settings
            </h3>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="vibration-enabled">Vibration</Label>
                <p className="text-xs text-muted-foreground">Vibrate on notifications (mobile devices)</p>
              </div>
              <Switch
                id="vibration-enabled"
                checked={notificationSettings.vibration.enabled}
                onCheckedChange={(checked) => handleVibrationChange("enabled", checked)}
              />
            </div>

            {notificationSettings.vibration.enabled && (
              <div className="space-y-2">
                <Label htmlFor="vibration-pattern">Vibration Pattern</Label>
                <RadioGroup
                  value={notificationSettings.vibration.pattern}
                  onValueChange={(value) => handleVibrationChange("pattern", value)}
                  className="grid grid-cols-2 gap-2"
                >
                  <div className="flex items-center space-x-2 rounded-md border p-2">
                    <RadioGroupItem value="standard" id="standard" />
                    <Label htmlFor="standard">Standard</Label>
                  </div>
                  <div className="flex items-center space-x-2 rounded-md border p-2">
                    <RadioGroupItem value="short" id="short" />
                    <Label htmlFor="short">Short</Label>
                  </div>
                  <div className="flex items-center space-x-2 rounded-md border p-2">
                    <RadioGroupItem value="long" id="long" />
                    <Label htmlFor="long">Long</Label>
                  </div>
                  <div className="flex items-center space-x-2 rounded-md border p-2">
                    <RadioGroupItem value="double" id="double" />
                    <Label htmlFor="double">Double Pulse</Label>
                  </div>
                </RadioGroup>
              </div>
            )}
          </div>
        </TabsContent>

        <TabsContent value="display" className="space-y-6 pt-6">
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Display Settings</h3>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="show-preview">Show Content Preview</Label>
                <p className="text-xs text-muted-foreground">Show message content in notifications</p>
              </div>
              <Switch
                id="show-preview"
                checked={notificationSettings.display.showPreview}
                onCheckedChange={(checked) => handleDisplayChange("showPreview", checked)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="notification-duration">Notification Duration (seconds)</Label>
              <div className="flex items-center gap-4">
                <Slider
                  id="notification-duration"
                  min={1}
                  max={10}
                  step={1}
                  value={[notificationSettings.display.duration]}
                  onValueChange={(value) => handleDisplayChange("duration", value[0])}
                  className="flex-1"
                />
                <span className="w-8 text-center">{notificationSettings.display.duration}s</span>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="notification-position">Notification Position</Label>
              <RadioGroup
                value={notificationSettings.display.position}
                onValueChange={(value) => handleDisplayChange("position", value)}
                className="grid grid-cols-2 gap-2"
              >
                <div className="flex items-center space-x-2 rounded-md border p-2">
                  <RadioGroupItem value="top-right" id="top-right" />
                  <Label htmlFor="top-right">Top Right</Label>
                </div>
                <div className="flex items-center space-x-2 rounded-md border p-2">
                  <RadioGroupItem value="top-left" id="top-left" />
                  <Label htmlFor="top-left">Top Left</Label>
                </div>
                <div className="flex items-center space-x-2 rounded-md border p-2">
                  <RadioGroupItem value="bottom-right" id="bottom-right" />
                  <Label htmlFor="bottom-right">Bottom Right</Label>
                </div>
                <div className="flex items-center space-x-2 rounded-md border p-2">
                  <RadioGroupItem value="bottom-left" id="bottom-left" />
                  <Label htmlFor="bottom-left">Bottom Left</Label>
                </div>
              </RadioGroup>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="schedule" className="space-y-6 pt-6">
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Quiet Hours</h3>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="quiet-hours-enabled">Enable Quiet Hours</Label>
                <p className="text-xs text-muted-foreground">Mute notifications during specified hours</p>
              </div>
              <Switch
                id="quiet-hours-enabled"
                checked={notificationSettings.schedule.quietHoursEnabled}
                onCheckedChange={(checked) => handleScheduleChange("quietHoursEnabled", checked)}
              />
            </div>

            {notificationSettings.schedule.quietHoursEnabled && (
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="quiet-hours-start">Start Time</Label>
                  <Input
                    id="quiet-hours-start"
                    type="time"
                    value={notificationSettings.schedule.quietHoursStart}
                    onChange={(e) => handleScheduleChange("quietHoursStart", e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="quiet-hours-end">End Time</Label>
                  <Input
                    id="quiet-hours-end"
                    type="time"
                    value={notificationSettings.schedule.quietHoursEnd}
                    onChange={(e) => handleScheduleChange("quietHoursEnd", e.target.value)}
                  />
                </div>
              </div>
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}

