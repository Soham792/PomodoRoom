"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Users, Clock, Video } from "lucide-react"

type StudyRoom = {
  id: string
  name: string
  subject: string
  participants: number
  maxParticipants: number
  timeRemaining: string
  host: {
    name: string
    avatar: string
  }
  isGoogleMeet?: boolean
  meetLink?: string
}

const studyRooms: StudyRoom[] = [
  {
    id: "room1",
    name: "Math Study Group",
    subject: "Mathematics",
    participants: 3,
    maxParticipants: 5,
    timeRemaining: "45:00",
    host: {
      name: "Alex",
      avatar: "A",
    },
    isGoogleMeet: true,
    meetLink: "https://meet.google.com/abc-defg-hij",
  },
  {
    id: "room2",
    name: "Physics Problem Solving",
    subject: "Physics",
    participants: 2,
    maxParticipants: 4,
    timeRemaining: "25:00",
    host: {
      name: "Taylor",
      avatar: "T",
    },
  },
  {
    id: "room3",
    name: "Literature Discussion",
    subject: "English",
    participants: 4,
    maxParticipants: 6,
    timeRemaining: "55:00",
    host: {
      name: "Jordan",
      avatar: "J",
    },
    isGoogleMeet: true,
    meetLink: "https://meet.google.com/xyz-abcd-efg",
  },
  {
    id: "room4",
    name: "History Essay Prep",
    subject: "History",
    participants: 2,
    maxParticipants: 5,
    timeRemaining: "30:00",
    host: {
      name: "Morgan",
      avatar: "M",
    },
  },
]

interface StudyRoomsListProps {
  onJoinRoom: (roomId: string) => void
  onJoinGoogleMeet?: (link: string) => void
}

export function StudyRoomsList({ onJoinRoom, onJoinGoogleMeet }: StudyRoomsListProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {studyRooms.map((room) => (
        <Card key={room.id} className="backdrop-blur-sm transition-all hover:shadow-md dark:bg-card/50">
          <CardContent className="p-6">
            <div className="mb-4 flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold">{room.name}</h3>
                  {room.isGoogleMeet && (
                    <Badge variant="outline" className="flex items-center gap-1">
                      <Video className="h-3 w-3" />
                      <span>Google Meet</span>
                    </Badge>
                  )}
                </div>
                <Badge variant="outline" className="mt-1">
                  {room.subject}
                </Badge>
              </div>
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <Clock className="h-4 w-4" />
                <span>{room.timeRemaining}</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Avatar className="h-6 w-6">
                  <AvatarFallback>{room.host.avatar}</AvatarFallback>
                </Avatar>
                <span className="text-sm">{room.host.name}</span>
              </div>
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <Users className="h-4 w-4" />
                <span>
                  {room.participants}/{room.maxParticipants}
                </span>
              </div>
            </div>
          </CardContent>
          <CardFooter className="border-t bg-muted/50 px-6 py-3">
            {room.isGoogleMeet ? (
              <Button
                className="w-full"
                onClick={() => onJoinGoogleMeet && onJoinGoogleMeet(room.meetLink || "")}
                variant="outline"
              >
                <Video className="mr-2 h-4 w-4" />
                Join Google Meet
              </Button>
            ) : (
              <Button className="w-full" onClick={() => onJoinRoom(room.id)}>
                Join Room
              </Button>
            )}
          </CardFooter>
        </Card>
      ))}
    </div>
  )
}

