"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { PomodoroTimer } from "@/components/pomodoro-timer"
import { FriendZoneChat } from "@/components/friend-zone-chat"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Users, ArrowLeft, Mic, MicOff, Video, VideoOff, Share2, MessageSquare, Clock } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Progress } from "@/components/ui/progress"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface ActiveRoomProps {
  roomId: string
  onLeave: () => void
}

export function ActiveRoom({ roomId, onLeave }: ActiveRoomProps) {
  const [room, setRoom] = useState({
    id: roomId,
    name: "Math Study Group",
    subject: "Mathematics",
    meetLink: "https://meet.google.com/abc-defg-hij",
    participants: [
      { id: "1", name: "Alex", avatar: "A", isHost: true, isActive: true },
      { id: "2", name: "Taylor", avatar: "T", isHost: false, isActive: true },
      { id: "3", name: "You", avatar: "Y", isHost: false, isActive: true },
      { id: "4", name: "Jordan", avatar: "J", isHost: false, isActive: false },
    ],
    notes:
      "- Review chapters 5-7\n- Solve practice problems 10-15\n- Discuss difficult concepts\n- Prepare for quiz on Friday",
  })

  const [audioEnabled, setAudioEnabled] = useState(true)
  const [videoEnabled, setVideoEnabled] = useState(false)
  const [showLeaveDialog, setShowLeaveDialog] = useState(false)
  const [showShareDialog, setShowShareDialog] = useState(false)
  const [showNotesDialog, setShowNotesDialog] = useState(false)
  const [editedNotes, setEditedNotes] = useState(room.notes)
  const [sessionTime, setSessionTime] = useState(0)
  const [isBreak, setIsBreak] = useState(false)
  const [showFeedbackDialog, setShowFeedbackDialog] = useState(false)
  const [feedback, setFeedback] = useState("")
  const [rating, setRating] = useState(0)

  // Simulate session timer
  useEffect(() => {
    const timer = setInterval(() => {
      setSessionTime((prev) => {
        // Switch to break after 25 minutes
        if (prev === 25 * 60 && !isBreak) {
          setIsBreak(true)
          return 0
        }
        // Switch back to work after 5 minutes break
        if (prev === 5 * 60 && isBreak) {
          setIsBreak(false)
          return 0
        }
        return prev + 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [isBreak])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
  }

  const openGoogleMeet = () => {
    window.open(room.meetLink, "_blank")
  }

  const handleSaveNotes = () => {
    setRoom((prev) => ({
      ...prev,
      notes: editedNotes,
    }))
    setShowNotesDialog(false)
  }

  const handleLeaveRoom = () => {
    setShowFeedbackDialog(true)
  }

  const handleSubmitFeedback = () => {
    // In a real app, this would send feedback to the server
    setShowFeedbackDialog(false)
    onLeave()
  }

  const handleSkipFeedback = () => {
    setShowFeedbackDialog(false)
    onLeave()
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="outline" size="icon" onClick={() => setShowLeaveDialog(true)}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h2 className="text-2xl font-bold">{room.name}</h2>
            <div className="flex items-center gap-2">
              <Badge variant="outline">{room.subject}</Badge>
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <Users className="h-4 w-4" />
                <span>{room.participants.filter((p) => p.isActive).length} active</span>
              </div>
              {isBreak ? (
                <Badge
                  variant="secondary"
                  className="bg-green-500/20 text-green-600 dark:bg-green-500/10 dark:text-green-400"
                >
                  Break Time: {formatTime(5 * 60 - sessionTime)}
                </Badge>
              ) : (
                <Badge variant="secondary" className="bg-primary/20 text-primary dark:bg-primary/10">
                  Work Time: {formatTime(25 * 60 - sessionTime)}
                </Badge>
              )}
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => setShowShareDialog(true)} className="hidden gap-2 sm:flex">
            <Share2 className="h-4 w-4" />
            <span>Share</span>
          </Button>
          <Button
            variant={audioEnabled ? "default" : "outline"}
            size="icon"
            onClick={() => setAudioEnabled(!audioEnabled)}
            className="transition-all hover:scale-105"
          >
            {audioEnabled ? <Mic className="h-5 w-5" /> : <MicOff className="h-5 w-5" />}
          </Button>
          <Button
            variant={videoEnabled ? "default" : "outline"}
            size="icon"
            onClick={() => setVideoEnabled(!videoEnabled)}
            className="transition-all hover:scale-105"
          >
            {videoEnabled ? <Video className="h-5 w-5" /> : <VideoOff className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-12">
        <div className="md:col-span-8">
          <Card className="backdrop-blur-sm transition-all hover:shadow-md dark:bg-card/50">
            <CardContent className="p-6">
              <div className="mb-6 flex flex-wrap items-center justify-center gap-4">
                {room.participants.map((participant) => (
                  <div key={participant.id} className="flex flex-col items-center gap-2">
                    <div className="relative">
                      <Avatar className={`h-24 w-24 transition-opacity ${!participant.isActive && "opacity-50"}`}>
                        <AvatarImage
                          src={`/placeholder.svg?height=96&width=96&text=${participant.avatar}`}
                          alt={participant.name}
                        />
                        <AvatarFallback className="text-2xl">{participant.avatar}</AvatarFallback>
                      </Avatar>
                      {participant.isHost && (
                        <Badge className="absolute -bottom-2 left-1/2 -translate-x-1/2" variant="secondary">
                          Host
                        </Badge>
                      )}
                      {!participant.isActive && (
                        <Badge className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-yellow-500/80 text-white">
                          Away
                        </Badge>
                      )}
                    </div>
                    <span className="font-medium">{participant.name}</span>
                  </div>
                ))}
              </div>

              <div className="mb-4 flex justify-center sm:hidden">
                <Button onClick={openGoogleMeet} className="gap-2">
                  <Video className="h-4 w-4" />
                  Open in Google Meet
                </Button>
              </div>

              <Tabs defaultValue="timer">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="timer" className="gap-2">
                    <Clock className="h-4 w-4" />
                    <span>Pomodoro Timer</span>
                  </TabsTrigger>
                  <TabsTrigger value="chat" className="gap-2">
                    <MessageSquare className="h-4 w-4" />
                    <span>Chat</span>
                  </TabsTrigger>
                </TabsList>
                <TabsContent value="timer" className="mt-4">
                  <PomodoroTimer />
                </TabsContent>
                <TabsContent value="chat" className="mt-4">
                  <div className="h-[400px]">
                    <FriendZoneChat />
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>

        <div className="md:col-span-4">
          <Card className="backdrop-blur-sm transition-all hover:shadow-md dark:bg-card/50">
            <CardContent className="p-6">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-lg font-semibold">Room Notes</h3>
                <Button variant="ghost" size="sm" onClick={() => setShowNotesDialog(true)}>
                  Edit
                </Button>
              </div>
              <div className="rounded-md border p-4">
                <p className="mb-2 text-sm text-muted-foreground">Shared notes for the study session:</p>
                <div className="whitespace-pre-wrap text-sm">{room.notes}</div>
              </div>

              <div className="mt-6">
                <h3 className="mb-4 text-lg font-semibold">Session Progress</h3>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Current Session</span>
                      <span className="text-sm text-muted-foreground">
                        {isBreak ? "Break" : "Focus"} - {formatTime(isBreak ? sessionTime : sessionTime)}
                      </span>
                    </div>
                    <Progress
                      value={isBreak ? (sessionTime / (5 * 60)) * 100 : (sessionTime / (25 * 60)) * 100}
                      className="h-2"
                      indicatorClassName={isBreak ? "bg-green-500" : undefined}
                    />
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Total Study Time</span>
                      <span className="text-sm text-muted-foreground">1h 45m</span>
                    </div>
                    <Progress value={70} className="h-2" />
                  </div>
                </div>
              </div>

              <div className="mt-6 flex justify-center">
                <Button variant="outline" className="w-full gap-2" onClick={openGoogleMeet}>
                  <Video className="h-4 w-4" />
                  Open in Google Meet
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Leave Room Dialog */}
      <Dialog open={showLeaveDialog} onOpenChange={setShowLeaveDialog}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Leave Study Room</DialogTitle>
            <DialogDescription>
              Are you sure you want to leave this study room? Your progress will be saved.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="flex flex-col gap-2 sm:flex-row sm:justify-between">
            <Button variant="outline" onClick={() => setShowLeaveDialog(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleLeaveRoom}>
              Leave Room
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Share Dialog */}
      <Dialog open={showShareDialog} onOpenChange={setShowShareDialog}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Share Study Room</DialogTitle>
            <DialogDescription>Invite others to join your study session by sharing this link.</DialogDescription>
          </DialogHeader>
          <div className="flex items-center space-x-2">
            <Input
              value={room.meetLink}
              readOnly
              className="flex-1"
              onClick={(e) => (e.target as HTMLInputElement).select()}
            />
            <Button
              variant="outline"
              size="icon"
              onClick={() => {
                navigator.clipboard.writeText(room.meetLink)
              }}
            >
              <Share2 className="h-4 w-4" />
            </Button>
          </div>
          <DialogFooter>
            <Button onClick={() => setShowShareDialog(false)}>Done</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Notes Dialog */}
      <Dialog open={showNotesDialog} onOpenChange={setShowNotesDialog}>
        <DialogContent className="sm:max-w-[550px]">
          <DialogHeader>
            <DialogTitle>Edit Room Notes</DialogTitle>
            <DialogDescription>These notes are shared with everyone in the room.</DialogDescription>
          </DialogHeader>
          <Textarea value={editedNotes} onChange={(e) => setEditedNotes(e.target.value)} className="min-h-[200px]" />
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowNotesDialog(false)}>
              Cancel
            </Button>
            <Button onClick={handleSaveNotes}>Save Notes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Feedback Dialog */}
      <Dialog open={showFeedbackDialog} onOpenChange={setShowFeedbackDialog}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Session Feedback</DialogTitle>
            <DialogDescription>Please rate your study session and provide any feedback.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="flex justify-center space-x-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <Button
                  key={star}
                  variant="ghost"
                  size="icon"
                  className={`h-10 w-10 ${rating >= star ? "text-yellow-500" : "text-muted-foreground"}`}
                  onClick={() => setRating(star)}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-8 w-8">
                    <path
                      fillRule="evenodd"
                      d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z"
                      clipRule="evenodd"
                    />
                  </svg>
                </Button>
              ))}
            </div>
            <div className="space-y-2">
              <Label htmlFor="feedback">Additional Feedback (Optional)</Label>
              <Textarea
                id="feedback"
                placeholder="What went well? What could be improved?"
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
              />
            </div>
          </div>
          <DialogFooter className="flex flex-col gap-2 sm:flex-row">
            <Button variant="outline" onClick={handleSkipFeedback} className="sm:flex-1">
              Skip
            </Button>
            <Button onClick={handleSubmitFeedback} className="sm:flex-1">
              Submit & Leave
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

