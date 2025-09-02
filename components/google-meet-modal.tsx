"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Copy } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

interface GoogleMeetModalProps {
  onClose: () => void
}

export function GoogleMeetModal({ onClose }: GoogleMeetModalProps) {
  const [meetLink, setMeetLink] = useState("")
  const [copied, setCopied] = useState(false)
  const [roomName, setRoomName] = useState("My Study Room")
  const [subject, setSubject] = useState("General")

  useEffect(() => {
    // Generate a fake Google Meet link
    const randomId = Math.random().toString(36).substring(2, 10)
    setMeetLink(`https://meet.google.com/${randomId}`)
  }, [])

  const handleCopy = () => {
    navigator.clipboard.writeText(meetLink)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleJoinMeet = () => {
    window.open(meetLink, "_blank")
  }

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Create Study Room with Google Meet</DialogTitle>
          <DialogDescription>Share this link with your friends to start studying together.</DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="room-name">Room Name</Label>
            <Input id="room-name" value={roomName} onChange={(e) => setRoomName(e.target.value)} />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="subject">Subject</Label>
            <Input id="subject" value={subject} onChange={(e) => setSubject(e.target.value)} />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="link">Google Meet Link</Label>
            <div className="flex items-center gap-2">
              <Input id="link" value={meetLink} readOnly className="flex-1" />
              <Button type="button" size="icon" variant="outline" onClick={handleCopy}>
                <Copy className="h-4 w-4" />
                <span className="sr-only">Copy</span>
              </Button>
            </div>
            {copied && <p className="text-sm text-green-500">Copied to clipboard!</p>}
          </div>
        </div>
        <DialogFooter className="flex flex-col-reverse sm:flex-row sm:justify-between sm:space-x-2">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleJoinMeet}>Join Google Meet</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

