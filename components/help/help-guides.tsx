"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Clock,
  CheckSquare,
  MessageSquare,
  Users,
  Gift,
  Settings,
  ChevronRight,
  ArrowLeft,
  BookOpen,
} from "lucide-react"

interface HelpGuidesProps {
  searchQuery: string
}

export function HelpGuides({ searchQuery }: HelpGuidesProps) {
  const [selectedGuide, setSelectedGuide] = useState<string | null>(null)

  const guides = [
    {
      id: "pomodoro",
      title: "Using the Pomodoro Timer",
      icon: <Clock className="h-5 w-5" />,
      description: "Learn how to use the Pomodoro technique to boost your productivity",
      content: (
        <div className="space-y-4">
          <h2 className="text-2xl font-bold">Using the Pomodoro Timer</h2>
          <p>
            The Pomodoro Technique is a time management method that uses a timer to break work into intervals,
            traditionally 25 minutes in length, separated by short breaks.
          </p>

          <h3 className="text-xl font-semibold mt-6">Getting Started</h3>
          <ol className="list-decimal list-inside space-y-2">
            <li>Navigate to the Study Rooms tab in your dashboard</li>
            <li>Find the Pomodoro Timer widget</li>
            <li>Click the Start button to begin your first Pomodoro session</li>
            <li>Work on your task until the timer rings</li>
            <li>Take a short break (5 minutes)</li>
            <li>Repeat the process</li>
            <li>After completing four Pomodoros, take a longer break (15-30 minutes)</li>
          </ol>

          <h3 className="text-xl font-semibold mt-6">Customizing Your Timer</h3>
          <p>You can customize your Pomodoro experience by adjusting the settings:</p>
          <ul className="list-disc list-inside space-y-2">
            <li>Click the Settings icon in the timer widget</li>
            <li>Adjust the duration of your Pomodoro sessions (default: 25 minutes)</li>
            <li>Adjust the duration of short breaks (default: 5 minutes)</li>
            <li>Adjust the duration of long breaks (default: 15 minutes)</li>
            <li>Enable or disable Focus Mode to block distractions during Pomodoro sessions</li>
          </ul>

          <h3 className="text-xl font-semibold mt-6">Focus Mode</h3>
          <p>Focus Mode helps you stay on task by blocking distractions during your Pomodoro sessions:</p>
          <ul className="list-disc list-inside space-y-2">
            <li>When enabled, Focus Mode activates automatically when you start a Pomodoro session</li>
            <li>It prevents keyboard inputs and mouse clicks to help you maintain focus</li>
            <li>You can exit Focus Mode at any time by pressing the ESC key</li>
            <li>Focus Mode automatically deactivates when your Pomodoro session ends</li>
          </ul>

          <h3 className="text-xl font-semibold mt-6">Tips for Effective Pomodoro Sessions</h3>
          <ul className="list-disc list-inside space-y-2">
            <li>Choose a specific task to work on before starting the timer</li>
            <li>Break complex tasks into smaller, manageable chunks</li>
            <li>Use the short breaks to stretch, hydrate, or rest your eyes</li>
            <li>Use the long breaks to take a walk, meditate, or have a snack</li>
            <li>Track your completed Pomodoros to measure your productivity</li>
          </ul>
        </div>
      ),
    },
    {
      id: "tasks",
      title: "Task Management",
      icon: <CheckSquare className="h-5 w-5" />,
      description: "Organize your tasks and track your progress",
      content: (
        <div className="space-y-4">
          <h2 className="text-2xl font-bold">Task Management</h2>
          <p>The Task Manager helps you organize your work, set priorities, and track your progress.</p>

          <h3 className="text-xl font-semibold mt-6">Creating Tasks</h3>
          <ol className="list-decimal list-inside space-y-2">
            <li>Navigate to the Tasks tab in your dashboard</li>
            <li>Use the input field at the top to add a new task</li>
            <li>Press Enter or click the Add button to create the task</li>
          </ol>

          <h3 className="text-xl font-semibold mt-6">Managing Tasks</h3>
          <ul className="list-disc list-inside space-y-2">
            <li>Check the checkbox to mark a task as complete</li>
            <li>Click the Edit icon to modify a task's description</li>
            <li>Click the Delete icon to remove a task</li>
            <li>Drag and drop tasks to reorder them by priority</li>
          </ul>

          <h3 className="text-xl font-semibold mt-6">Task Categories</h3>
          <p>Organize your tasks into categories:</p>
          <ul className="list-disc list-inside space-y-2">
            <li>Click the "Categories" button to view and manage categories</li>
            <li>Create custom categories for different subjects or projects</li>
            <li>Assign tasks to specific categories</li>
            <li>Filter tasks by category to focus on specific areas</li>
          </ul>

          <h3 className="text-xl font-semibold mt-6">Setting Deadlines</h3>
          <ul className="list-disc list-inside space-y-2">
            <li>Click the calendar icon when creating or editing a task</li>
            <li>Select a due date and time</li>
            <li>Receive notifications as deadlines approach</li>
            <li>View tasks sorted by deadline in the "Upcoming" view</li>
          </ul>

          <h3 className="text-xl font-semibold mt-6">Task Statistics</h3>
          <p>Track your productivity with task statistics:</p>
          <ul className="list-disc list-inside space-y-2">
            <li>View your task completion rate</li>
            <li>See how many tasks you complete each day/week</li>
            <li>Analyze which categories take up most of your time</li>
            <li>Identify productivity patterns to optimize your workflow</li>
          </ul>
        </div>
      ),
    },
    {
      id: "messaging",
      title: "Messaging & Chat",
      icon: <MessageSquare className="h-5 w-5" />,
      description: "Connect with your study buddies through real-time chat",
      content: (
        <div className="space-y-4">
          <h2 className="text-2xl font-bold">Messaging & Chat</h2>
          <p>The messaging system allows you to communicate with friends and study groups in real-time.</p>

          <h3 className="text-xl font-semibold mt-6">Starting Conversations</h3>
          <ol className="list-decimal list-inside space-y-2">
            <li>Navigate to the Messages tab in your dashboard</li>
            <li>Click the "+" button to start a new conversation</li>
            <li>Select a contact or create a group conversation</li>
            <li>Type your message and press Enter to send</li>
          </ol>

          <h3 className="text-xl font-semibold mt-6">Managing Conversations</h3>
          <ul className="list-disc list-inside space-y-2">
            <li>Pin important conversations for quick access</li>
            <li>Archive old conversations to keep your inbox organized</li>
            <li>Search for specific messages using the search bar</li>
            <li>Filter conversations by unread, groups, or pinned</li>
          </ul>

          <h3 className="text-xl font-semibold mt-6">Group Chats</h3>
          <p>Create and manage group conversations:</p>
          <ul className="list-disc list-inside space-y-2">
            <li>Click the "+" button and select "Group Chat"</li>
            <li>Name your group and add members</li>
            <li>Customize group settings and permissions</li>
            <li>Add or remove members as needed</li>
          </ul>

          <h3 className="text-xl font-semibold mt-6">Sharing Files</h3>
          <ul className="list-disc list-inside space-y-2">
            <li>Click the paperclip icon in the message input</li>
            <li>Select a file from your device</li>
            <li>Add an optional message and send</li>
            <li>View and download shared files in the conversation</li>
          </ul>

          <h3 className="text-xl font-semibold mt-6">Message Features</h3>
          <p>Enhance your conversations with these features:</p>
          <ul className="list-disc list-inside space-y-2">
            <li>Use emojis to express yourself</li>
            <li>React to messages with quick reactions</li>
            <li>Reply to specific messages in a thread</li>
            <li>Format text with basic markdown (bold, italic, etc.)</li>
            <li>Share links to study resources</li>
          </ul>
        </div>
      ),
    },
    {
      id: "study-rooms",
      title: "Study Rooms",
      icon: <Users className="h-5 w-5" />,
      description: "Join or create virtual study rooms with others",
      content: (
        <div className="space-y-4">
          <h2 className="text-2xl font-bold">Study Rooms</h2>
          <p>Study Rooms allow you to collaborate with others in virtual spaces designed for focused learning.</p>

          <h3 className="text-xl font-semibold mt-6">Joining a Study Room</h3>
          <ol className="list-decimal list-inside space-y-2">
            <li>Navigate to the Study Rooms tab in your dashboard</li>
            <li>Browse the list of active study rooms</li>
            <li>Click "Join Room" on any available room</li>
            <li>Alternatively, use the "Join Random Room" option to be matched automatically</li>
          </ol>

          <h3 className="text-xl font-semibold mt-6">Creating a Study Room</h3>
          <ul className="list-disc list-inside space-y-2">
            <li>Click "Create a Study Room" on the Study Rooms page</li>
            <li>Enter a room name and select a subject</li>
            <li>Set the maximum number of participants</li>
            <li>Click "Generate Google Meet Link" to create a video conference</li>
            <li>Share the link with friends or make the room public</li>
          </ul>

          <h3 className="text-xl font-semibold mt-6">Room Features</h3>
          <p>Each study room includes these features:</p>
          <ul className="list-disc list-inside space-y-2">
            <li>Shared Pomodoro timer for synchronized study sessions</li>
            <li>Chat panel for text communication</li>
            <li>Video conferencing via Google Meet integration</li>
            <li>Shared notes for collaborative note-taking</li>
            <li>Session progress tracking</li>
          </ul>

          <h3 className="text-xl font-semibold mt-6">Room Etiquette</h3>
          <ul className="list-disc list-inside space-y-2">
            <li>Mute your microphone when not speaking</li>
            <li>Use the chat for questions or comments</li>
            <li>Respect the Pomodoro timer schedule</li>
            <li>Ask before sharing links or resources</li>
            <li>Provide feedback at the end of sessions</li>
          </ul>

          <h3 className="text-xl font-semibold mt-6">Finding the Right Room</h3>
          <p>Tips for finding study rooms that match your needs:</p>
          <ul className="list-disc list-inside space-y-2">
            <li>Filter rooms by subject to find relevant study groups</li>
            <li>Check the participant count for smaller or larger groups</li>
            <li>Look for rooms with similar study goals</li>
            <li>Join rooms with active hosts for better structure</li>
            <li>Create your own room if you can't find a suitable match</li>
          </ul>
        </div>
      ),
    },
    {
      id: "rewards",
      title: "Rewards System",
      icon: <Gift className="h-5 w-5" />,
      description: "Earn points and redeem rewards for your achievements",
      content: (
        <div className="space-y-4">
          <h2 className="text-2xl font-bold">Rewards System</h2>
          <p>
            The Rewards System gamifies your learning experience by awarding points for completed activities and
            allowing you to redeem them for perks.
          </p>

          <h3 className="text-xl font-semibold mt-6">Earning Points</h3>
          <p>You can earn points through various activities:</p>
          <ul className="list-disc list-inside space-y-2">
            <li>Completing Pomodoro sessions (25 points per session)</li>
            <li>Finishing tasks (10 points per task)</li>
            <li>Participating in study rooms (15 points per hour)</li>
            <li>Maintaining daily streaks (bonus points for consecutive days)</li>
            <li>Achieving milestones and completing challenges</li>
          </ul>

          <h3 className="text-xl font-semibold mt-6">Levels and Progression</h3>
          <p>As you accumulate points, you'll progress through different levels:</p>
          <ul className="list-disc list-inside space-y-2">
            <li>Bronze: 0-250 points</li>
            <li>Silver: 251-500 points</li>
            <li>Gold: 501-1000 points</li>
            <li>Platinum: 1001-2000 points</li>
            <li>Diamond: 2001+ points</li>
          </ul>
          <p>Each level unlocks new rewards and features.</p>

          <h3 className="text-xl font-semibold mt-6">Redeeming Rewards</h3>
          <ul className="list-disc list-inside space-y-2">
            <li>Navigate to the Rewards tab in your dashboard</li>
            <li>Browse available rewards based on your level</li>
            <li>Click "Redeem" on the reward you want to claim</li>
            <li>Confirm your redemption</li>
            <li>Follow the instructions to receive your reward</li>
          </ul>

          <h3 className="text-xl font-semibold mt-6">Available Rewards</h3>
          <p>Examples of rewards you can redeem:</p>
          <ul className="list-disc list-inside space-y-2">
            <li>Coffee shop vouchers</li>
            <li>Premium features access</li>
            <li>Online course discounts</li>
            <li>Digital gift cards</li>
            <li>Custom profile badges and themes</li>
          </ul>

          <h3 className="text-xl font-semibold mt-6">Achievements</h3>
          <p>Track your progress with special achievements:</p>
          <ul className="list-disc list-inside space-y-2">
            <li>Study Guru: Complete 100 hours of study time</li>
            <li>Task Master: Complete 100 tasks</li>
            <li>Social Butterfly: Join 50 study rooms</li>
            <li>Perfect Week: Study every day for a week</li>
            <li>Focus Champion: Complete 50 Pomodoro cycles</li>
          </ul>
          <p>Each achievement earns you bonus points and special badges for your profile.</p>
        </div>
      ),
    },
    {
      id: "settings",
      title: "Account Settings",
      icon: <Settings className="h-5 w-5" />,
      description: "Customize your account and preferences",
      content: (
        <div className="space-y-4">
          <h2 className="text-2xl font-bold">Account Settings</h2>
          <p>Manage your account settings and preferences to personalize your PomodoRoom experience.</p>

          <h3 className="text-xl font-semibold mt-6">Profile Settings</h3>
          <ol className="list-decimal list-inside space-y-2">
            <li>Navigate to Settings in your dashboard</li>
            <li>Select the Account tab</li>
            <li>Update your profile information (name, email, bio)</li>
            <li>Change your profile picture</li>
            <li>Set your timezone for accurate scheduling</li>
          </ol>

          <h3 className="text-xl font-semibold mt-6">Notification Settings</h3>
          <p>Customize how and when you receive notifications:</p>
          <ul className="list-disc list-inside space-y-2">
            <li>Choose notification channels (email, push, in-app)</li>
            <li>Configure study reminders and task updates</li>
            <li>Adjust sound and vibration settings</li>
            <li>Set notification display preferences</li>
            <li>Configure quiet hours to mute notifications during specific times</li>
          </ul>

          <h3 className="text-xl font-semibold mt-6">Appearance Settings</h3>
          <p>Customize the look and feel of the application:</p>
          <ul className="list-disc list-inside space-y-2">
            <li>Choose between light, dark, or system theme</li>
            <li>Select a color scheme</li>
            <li>Adjust font size and family</li>
            <li>Set layout density (compact, comfortable, spacious)</li>
            <li>Enable or disable animations</li>
          </ul>

          <h3 className="text-xl font-semibold mt-6">Privacy Settings</h3>
          <ul className="list-disc list-inside space-y-2">
            <li>Control who can see your online status</li>
            <li>Manage friend requests and group invites</li>
            <li>Set profile visibility preferences</li>
            <li>Configure messaging privacy</li>
            <li>Manage your data and activity tracking</li>
          </ul>

          <h3 className="text-xl font-semibold mt-6">Integrations</h3>
          <p>Connect PomodoRoom with other services:</p>
          <ul className="list-disc list-inside space-y-2">
            <li>Link your Google Calendar to sync study sessions</li>
            <li>Connect Google Meet for video conferencing</li>
            <li>Integrate with cloud storage services</li>
            <li>Connect with productivity tools like Notion</li>
            <li>Add new integrations as needed</li>
          </ul>

          <h3 className="text-xl font-semibold mt-6">Account Security</h3>
          <ul className="list-disc list-inside space-y-2">
            <li>Change your password</li>
            <li>Enable two-factor authentication</li>
            <li>View active sessions and devices</li>
            <li>Manage connected applications</li>
            <li>Download or delete your data</li>
          </ul>
        </div>
      ),
    },
  ]

  // Filter guides based on search query
  const filteredGuides = searchQuery
    ? guides.filter(
        (guide) =>
          guide.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          guide.description.toLowerCase().includes(searchQuery.toLowerCase()),
      )
    : guides

  if (selectedGuide) {
    const guide = guides.find((g) => g.id === selectedGuide)

    if (!guide) {
      return <div>Guide not found</div>
    }

    return (
      <div className="space-y-6">
        <Button variant="ghost" onClick={() => setSelectedGuide(null)} className="mb-4 -ml-2">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Guides
        </Button>

        {guide.content}
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold mb-4">User Guides</h2>
        <p className="text-sm text-muted-foreground mb-6">
          Learn how to use PomodoRoom's features with our comprehensive guides
        </p>
      </div>

      {filteredGuides.length > 0 ? (
        <div className="grid gap-4">
          {filteredGuides.map((guide) => (
            <div
              key={guide.id}
              className="flex items-center justify-between rounded-lg border p-4 cursor-pointer hover:border-primary transition-colors"
              onClick={() => setSelectedGuide(guide.id)}
            >
              <div className="flex items-center gap-3">
                <div className="rounded-full bg-primary/10 p-2 text-primary">{guide.icon}</div>
                <div>
                  <h3 className="font-medium">{guide.title}</h3>
                  <p className="text-sm text-muted-foreground">{guide.description}</p>
                </div>
              </div>
              <ChevronRight className="h-5 w-5 text-muted-foreground" />
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-10 text-center">
          <div className="rounded-full bg-muted p-3 mb-4">
            <BookOpen className="h-6 w-6 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-medium mb-2">No guides found</h3>
          <p className="text-muted-foreground">Try a different search term or browse all guides</p>
        </div>
      )}
    </div>
  )
}

