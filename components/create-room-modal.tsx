"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Copy, Check, Video } from "lucide-react"

interface CreateRoomModalProps {
  isOpen: boolean
  onClose: () => void
}

export function CreateRoomModal({ isOpen, onClose }: CreateRoomModalProps) {
  const [roomName, setRoomName] = useState("")
  const [subject, setSubject] = useState("")
  const [maxParticipants, setMaxParticipants] = useState(5)
  const [meetLink, setMeetLink] = useState("")
  const [copied, setCopied] = useState(false)
  const [step, setStep] = useState(1)

  const generateMeetLink = () => {
    // In a real app, this would integrate with Google Meet API
    // For now, we'll simulate a link
    const randomId = Math.random().toString(36).substring(2, 10)
    return `https://meet.google.com/${randomId}`
  }

  const handleCreateRoom = () => {
    const link = generateMeetLink()
    setMeetLink(link)
    setStep(2)
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(meetLink)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleClose = () => {
    setRoomName("")
    setSubject("")
    setMaxParticipants(5)
    setMeetLink("")
    setStep(1)
    onClose()
  }

  const openGoogleMeet = () => {
    window.open(meetLink, "_blank")
    handleClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[500px]">
        {step === 1 ? (
          <>
            <DialogHeader>
              <DialogTitle>Create a Study Room</DialogTitle>
              <DialogDescription>
                Set up your study room details and generate a Google Meet link to share with others.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="room-name">Room Name</Label>
                <Input
                  id="room-name"
                  placeholder="e.g., Math Study Group"
                  value={roomName}
                  onChange={(e) => setRoomName(e.target.value)}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="subject">Subject</Label>
                <Select value={subject} onValueChange={setSubject}>
                  <SelectTrigger id="subject">
                    <SelectValue placeholder="Select a subject" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="mathematics">Mathematics</SelectItem>
                    <SelectItem value="physics">Physics</SelectItem>
                    <SelectItem value="chemistry">Chemistry</SelectItem>
                    <SelectItem value="biology">Biology</SelectItem>
                    <SelectItem value="english">English</SelectItem>
                    <SelectItem value="history">History</SelectItem>
                    <SelectItem value="computer-science">Computer Science</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="max-participants">Maximum Participants: {maxParticipants}</Label>
                <Slider
                  id="max-participants"
                  min={2}
                  max={10}
                  step={1}
                  value={[maxParticipants]}
                  onValueChange={(value) => setMaxParticipants(value[0])}
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={handleClose}>
                Cancel
              </Button>
              <Button onClick={handleCreateRoom} disabled={!roomName || !subject}>
                Generate Google Meet Link
              </Button>
            </DialogFooter>
          </>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle>Your Google Meet Link is Ready</DialogTitle>
              <DialogDescription>Share this link with others to invite them to your study room.</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="rounded-md bg-muted p-4">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-sm font-medium">Google Meet Link</span>
                  <Button variant="ghost" size="sm" className="h-8 gap-1 px-2" onClick={copyToClipboard}>
                    {copied ? (
                      <>
                        <Check className="h-4 w-4" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" />
                        <span>Copy</span>
                      </>
                    )}
                  </Button>
                </div>
                <p className="break-all text-sm">{meetLink}</p>
              </div>
              <div className="rounded-md border p-4">
                <h4 className="mb-2 font-medium">Room Details</h4>
                <div className="grid gap-1 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Name:</span>
                    <span>{roomName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Subject:</span>
                    <span>{subject}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Max Participants:</span>
                    <span>{maxParticipants}</span>
                  </div>
                </div>
              </div>
            </div>
            <DialogFooter className="flex flex-col gap-2 sm:flex-row">
              <Button variant="outline" onClick={handleClose} className="sm:flex-1">
                Close
              </Button>
              <Button onClick={openGoogleMeet} className="gap-2 sm:flex-1">
                <Video className="h-4 w-4" />
                <span>Open Google Meet</span>
              </Button>
            </DialogFooter>
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}

