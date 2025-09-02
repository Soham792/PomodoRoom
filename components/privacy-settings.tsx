"use client"

import { useState } from "react"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Button } from "@/components/ui/button"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Shield, Eye, Users, Clock, Download, Trash2 } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Alert, AlertDescription } from "@/components/ui/alert"

export function PrivacySettings() {
  const [privacySettings, setPrivacySettings] = useState({
    visibility: {
      showOnlineStatus: true,
      showLastSeen: true,
      showStudyStats: true,
      showTaskProgress: false,
    },
    social: {
      allowFriendRequests: true,
      allowGroupInvites: true,
      whoCanSeeMyProfile: "everyone",
      whoCanMessageMe: "friends",
    },
    activity: {
      saveStudyHistory: true,
      trackProductivity: true,
      collectAnalytics: true,
    },
  })

  const [showDeleteDataDialog, setShowDeleteDataDialog] = useState(false)

  const handleVisibilityChange = (setting: string, value: boolean) => {
    setPrivacySettings((prev) => ({
      ...prev,
      visibility: {
        ...prev.visibility,
        [setting]: value,
      },
    }))
  }

  const handleSocialChange = (setting: string, value: any) => {
    setPrivacySettings((prev) => ({
      ...prev,
      social: {
        ...prev.social,
        [setting]: value,
      },
    }))
  }

  const handleActivityChange = (setting: string, value: boolean) => {
    setPrivacySettings((prev) => ({
      ...prev,
      activity: {
        ...prev.activity,
        [setting]: value,
      },
    }))
  }

  const handleDeleteData = () => {
    // In a real app, this would call an API to delete user data
    setShowDeleteDataDialog(false)
  }

  const downloadData = () => {
    // In a real app, this would generate and download user data
    console.log("Downloading user data...")
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold mb-4">Privacy Settings</h2>
        <p className="text-sm text-muted-foreground mb-6">Control your privacy and data settings</p>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-medium flex items-center gap-2">
          <Eye className="h-5 w-5 text-primary" />
          Visibility
        </h3>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="online-status">Show Online Status</Label>
              <p className="text-xs text-muted-foreground">Let others see when you're online</p>
            </div>
            <Switch
              id="online-status"
              checked={privacySettings.visibility.showOnlineStatus}
              onCheckedChange={(checked) => handleVisibilityChange("showOnlineStatus", checked)}
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="last-seen">Show Last Seen</Label>
              <p className="text-xs text-muted-foreground">Let others see when you were last active</p>
            </div>
            <Switch
              id="last-seen"
              checked={privacySettings.visibility.showLastSeen}
              onCheckedChange={(checked) => handleVisibilityChange("showLastSeen", checked)}
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="study-stats">Show Study Statistics</Label>
              <p className="text-xs text-muted-foreground">Let others see your study statistics</p>
            </div>
            <Switch
              id="study-stats"
              checked={privacySettings.visibility.showStudyStats}
              onCheckedChange={(checked) => handleVisibilityChange("showStudyStats", checked)}
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="task-progress">Show Task Progress</Label>
              <p className="text-xs text-muted-foreground">Let others see your task completion progress</p>
            </div>
            <Switch
              id="task-progress"
              checked={privacySettings.visibility.showTaskProgress}
              onCheckedChange={(checked) => handleVisibilityChange("showTaskProgress", checked)}
            />
          </div>
        </div>
      </div>

      <Separator />

      <div className="space-y-4">
        <h3 className="text-lg font-medium flex items-center gap-2">
          <Users className="h-5 w-5 text-primary" />
          Social Privacy
        </h3>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="friend-requests">Allow Friend Requests</Label>
              <p className="text-xs text-muted-foreground">Let others send you friend requests</p>
            </div>
            <Switch
              id="friend-requests"
              checked={privacySettings.social.allowFriendRequests}
              onCheckedChange={(checked) => handleSocialChange("allowFriendRequests", checked)}
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="group-invites">Allow Group Invites</Label>
              <p className="text-xs text-muted-foreground">Let others invite you to study groups</p>
            </div>
            <Switch
              id="group-invites"
              checked={privacySettings.social.allowGroupInvites}
              onCheckedChange={(checked) => handleSocialChange("allowGroupInvites", checked)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="profile-visibility">Who can see my profile</Label>
            <RadioGroup
              value={privacySettings.social.whoCanSeeMyProfile}
              onValueChange={(value) => handleSocialChange("whoCanSeeMyProfile", value)}
              className="grid grid-cols-1 gap-2"
            >
              <div className="flex items-center space-x-2 rounded-md border p-3">
                <RadioGroupItem value="everyone" id="everyone-profile" />
                <Label htmlFor="everyone-profile">Everyone</Label>
              </div>
              <div className="flex items-center space-x-2 rounded-md border p-3">
                <RadioGroupItem value="friends" id="friends-profile" />
                <Label htmlFor="friends-profile">Friends only</Label>
              </div>
              <div className="flex items-center space-x-2 rounded-md border p-3">
                <RadioGroupItem value="nobody" id="nobody-profile" />
                <Label htmlFor="nobody-profile">Nobody</Label>
              </div>
            </RadioGroup>
          </div>

          <div className="space-y-2">
            <Label htmlFor="messaging-privacy">Who can message me</Label>
            <RadioGroup
              value={privacySettings.social.whoCanMessageMe}
              onValueChange={(value) => handleSocialChange("whoCanMessageMe", value)}
              className="grid grid-cols-1 gap-2"
            >
              <div className="flex items-center space-x-2 rounded-md border p-3">
                <RadioGroupItem value="everyone" id="everyone-message" />
                <Label htmlFor="everyone-message">Everyone</Label>
              </div>
              <div className="flex items-center space-x-2 rounded-md border p-3">
                <RadioGroupItem value="friends" id="friends-message" />
                <Label htmlFor="friends-message">Friends only</Label>
              </div>
              <div className="flex items-center space-x-2 rounded-md border p-3">
                <RadioGroupItem value="nobody" id="nobody-message" />
                <Label htmlFor="nobody-message">Nobody</Label>
              </div>
            </RadioGroup>
          </div>
        </div>
      </div>

      <Separator />

      <div className="space-y-4">
        <h3 className="text-lg font-medium flex items-center gap-2">
          <Clock className="h-5 w-5 text-primary" />
          Activity & Data
        </h3>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="study-history">Save Study History</Label>
              <p className="text-xs text-muted-foreground">Keep a record of your study sessions</p>
            </div>
            <Switch
              id="study-history"
              checked={privacySettings.activity.saveStudyHistory}
              onCheckedChange={(checked) => handleActivityChange("saveStudyHistory", checked)}
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="productivity-tracking">Track Productivity</Label>
              <p className="text-xs text-muted-foreground">Analyze your productivity patterns</p>
            </div>
            <Switch
              id="productivity-tracking"
              checked={privacySettings.activity.trackProductivity}
              onCheckedChange={(checked) => handleActivityChange("trackProductivity", checked)}
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="analytics">Collect Analytics</Label>
              <p className="text-xs text-muted-foreground">Help us improve by sharing anonymous usage data</p>
            </div>
            <Switch
              id="analytics"
              checked={privacySettings.activity.collectAnalytics}
              onCheckedChange={(checked) => handleActivityChange("collectAnalytics", checked)}
            />
          </div>
        </div>
      </div>

      <Separator />

      <div className="space-y-4">
        <h3 className="text-lg font-medium flex items-center gap-2">
          <Shield className="h-5 w-5 text-primary" />
          Your Data
        </h3>

        <div className="rounded-lg border p-4">
          <p className="text-sm mb-4">You can download all your data or delete it permanently from our servers.</p>
          <div className="flex flex-col gap-2 sm:flex-row">
            <Button variant="outline" onClick={downloadData} className="gap-2">
              <Download className="h-4 w-4" />
              Download My Data
            </Button>
            <Button variant="destructive" onClick={() => setShowDeleteDataDialog(true)} className="gap-2">
              <Trash2 className="h-4 w-4" />
              Delete My Data
            </Button>
          </div>
        </div>
      </div>

      {/* Delete Data Dialog */}
      <Dialog open={showDeleteDataDialog} onOpenChange={setShowDeleteDataDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Your Data</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete all your data? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>

          <div className="py-4">
            <Alert variant="destructive">
              <AlertDescription>
                This will permanently delete all your study history, statistics, and personal data from our servers.
                Your account will remain active.
              </AlertDescription>
            </Alert>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDeleteDataDialog(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleDeleteData}>
              Delete My Data
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

