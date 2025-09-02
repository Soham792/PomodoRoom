"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardNav } from "@/components/dashboard-nav"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calendar, CheckSquare, Clock, Target, Trophy, Users } from "lucide-react"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"

export default function StatsPage() {
  const [activeTab, setActiveTab] = useState("overview")

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted">
      <DashboardHeader />
      <div className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <DashboardNav activeItem="stats" />
          </div>
          <div className="lg:col-span-9">
            <div className="mb-6">
              <h1 className="text-2xl font-bold">Statistics</h1>
              <p className="text-muted-foreground">Track your productivity and achievements</p>
            </div>

            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="study">Study Time</TabsTrigger>
                <TabsTrigger value="tasks">Tasks</TabsTrigger>
                <TabsTrigger value="achievements">Achievements</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="mt-6 space-y-6">
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  <StatsCard
                    title="Total Study Time"
                    value="124h 35m"
                    description="This month: 18h 42m"
                    icon={<Clock className="h-4 w-4" />}
                    trend="+12%"
                  />
                  <StatsCard
                    title="Tasks Completed"
                    value="89"
                    description="This month: 24 tasks"
                    icon={<CheckSquare className="h-4 w-4" />}
                    trend="+8%"
                  />
                  <StatsCard
                    title="Study Sessions"
                    value="56"
                    description="This month: 12 sessions"
                    icon={<Users className="h-4 w-4" />}
                    trend="+5%"
                  />
                  <StatsCard
                    title="Points Earned"
                    value="750"
                    description="Until next level: 250"
                    icon={<Trophy className="h-4 w-4" />}
                    trend="+15%"
                  />
                </div>

                <div className="grid gap-6 lg:grid-cols-2">
                  <Card className="backdrop-blur-sm dark:bg-card/50">
                    <CardHeader className="pb-2">
                      <CardTitle className="flex items-center gap-2 text-base font-medium">
                        <Calendar className="h-4 w-4 text-primary" />
                        Study Activity
                      </CardTitle>
                      <CardDescription>Last 4 weeks</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <ActivityChart />
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="backdrop-blur-sm dark:bg-card/50">
                    <CardHeader className="pb-2">
                      <CardTitle className="flex items-center gap-2 text-base font-medium">
                        <Target className="h-4 w-4 text-primary" />
                        Weekly Goals
                      </CardTitle>
                      <CardDescription>Current progress</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <GoalProgress title="Study Time" current={15} target={20} unit="hours" />
                        <GoalProgress title="Tasks Completed" current={18} target={25} unit="tasks" />
                        <GoalProgress title="Sessions Joined" current={5} target={7} unit="sessions" />
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <Card className="backdrop-blur-sm dark:bg-card/50">
                  <CardHeader className="pb-2">
                    <CardTitle className="flex items-center gap-2 text-base font-medium">
                      <Trophy className="h-4 w-4 text-primary" />
                      Recent Achievements
                    </CardTitle>
                    <CardDescription>Your latest accomplishments</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
                      <Achievement title="Study Streak" description="Studied for 5 days in a row" date="2 days ago" />
                      <Achievement title="Task Master" description="Completed 50 tasks" date="1 week ago" />
                      <Achievement title="Team Player" description="Joined 25 study rooms" date="2 weeks ago" />
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="study" className="mt-6 space-y-6">
                <Card className="backdrop-blur-sm dark:bg-card/50">
                  <CardHeader>
                    <CardTitle>Study Time Distribution</CardTitle>
                    <CardDescription>Hours spent on different subjects</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      <SubjectDistributionChart />

                      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        <TimeStatCard title="Mathematics" value="42h 15m" percentage={34} />
                        <TimeStatCard title="Physics" value="31h 20m" percentage={25} />
                        <TimeStatCard title="Computer Science" value="28h 45m" percentage={23} />
                        <TimeStatCard title="English" value="12h 30m" percentage={10} />
                        <TimeStatCard title="History" value="9h 45m" percentage={8} />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <div className="grid gap-6 lg:grid-cols-2">
                  <Card className="backdrop-blur-sm dark:bg-card/50">
                    <CardHeader>
                      <CardTitle>Study Sessions</CardTitle>
                      <CardDescription>Your session history</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <StudySessionHistory />
                    </CardContent>
                  </Card>

                  <Card className="backdrop-blur-sm dark:bg-card/50">
                    <CardHeader>
                      <CardTitle>Productivity Patterns</CardTitle>
                      <CardDescription>When you study best</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ProductivityHeatmap />
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="tasks" className="mt-6 space-y-6">
                <div className="grid gap-6 lg:grid-cols-2">
                  <Card className="backdrop-blur-sm dark:bg-card/50">
                    <CardHeader>
                      <CardTitle>Task Completion</CardTitle>
                      <CardDescription>Weekly breakdown</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <TaskCompletionChart />
                    </CardContent>
                  </Card>

                  <Card className="backdrop-blur-sm dark:bg-card/50">
                    <CardHeader>
                      <CardTitle>Task Categories</CardTitle>
                      <CardDescription>Distribution by type</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <TaskCategoriesChart />
                    </CardContent>
                  </Card>
                </div>

                <Card className="backdrop-blur-sm dark:bg-card/50">
                  <CardHeader>
                    <CardTitle>Recent Task History</CardTitle>
                    <CardDescription>Your latest completed tasks</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <RecentTasksList />
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="achievements" className="mt-6 space-y-6">
                <Card className="backdrop-blur-sm dark:bg-card/50">
                  <CardHeader>
                    <CardTitle>Achievement Progress</CardTitle>
                    <CardDescription>Track your journey</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      <div className="mb-4 flex items-center justify-between">
                        <h3 className="text-base font-medium">Level: Gold</h3>
                        <Button variant="outline" size="sm">
                          View All Levels
                        </Button>
                      </div>

                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Progress to Platinum</span>
                          <span className="text-sm">750/1000 points</span>
                        </div>
                        <Progress value={75} className="h-2" />
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        <AchievementCard
                          title="Study Guru"
                          description="Complete 100 hours of study time"
                          progress={75}
                          current="75 hours"
                          max="100 hours"
                        />
                        <AchievementCard
                          title="Task Master"
                          description="Complete 100 tasks"
                          progress={89}
                          current="89 tasks"
                          max="100 tasks"
                        />
                        <AchievementCard
                          title="Social Butterfly"
                          description="Join 50 study rooms"
                          progress={56}
                          current="28 rooms"
                          max="50 rooms"
                        />
                        <AchievementCard
                          title="Perfect Week"
                          description="Study every day for a week"
                          progress={71}
                          current="5 days"
                          max="7 days"
                        />
                        <AchievementCard
                          title="Focus Champion"
                          description="Complete 50 Pomodoro cycles"
                          progress={64}
                          current="32 cycles"
                          max="50 cycles"
                        />
                        <AchievementCard
                          title="Team Player"
                          description="Study with 20 different people"
                          progress={40}
                          current="8 people"
                          max="20 people"
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="backdrop-blur-sm dark:bg-card/50">
                  <CardHeader>
                    <CardTitle>Reward History</CardTitle>
                    <CardDescription>Points earned and redeemed</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <RewardHistory />
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  )
}

function StatsCard({ title, value, description, icon, trend }) {
  const isTrendPositive = trend.startsWith("+")

  return (
    <Card className="backdrop-blur-sm transition-all hover:shadow-md dark:bg-card/50">
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <span className="rounded-md bg-primary/10 p-2 text-primary">{icon}</span>
          <Badge
            variant={isTrendPositive ? "outline" : "secondary"}
            className={isTrendPositive ? "bg-green-500/20 text-green-600 dark:bg-green-500/10 dark:text-green-400" : ""}
          >
            {trend}
          </Badge>
        </div>
        <div className="mt-4">
          <h3 className="text-3xl font-bold">{value}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{title}</p>
          <p className="mt-2 text-xs text-muted-foreground">{description}</p>
        </div>
      </CardContent>
    </Card>
  )
}

function ActivityChart() {
  // This is a placeholder for a real chart component
  // In a real app, you would use a chart library like recharts or chart.js
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
  const weeksData = [
    [2, 3, 5, 2, 4, 1, 0],
    [3, 2, 4, 3, 5, 2, 1],
    [1, 4, 3, 2, 6, 3, 2],
    [4, 5, 2, 3, 4, 2, 3],
  ]

  return (
    <div className="space-y-3">
      <div className="flex justify-between text-xs text-muted-foreground">
        {days.map((day) => (
          <span key={day}>{day}</span>
        ))}
      </div>
      <div className="space-y-2">
        {weeksData.map((week, i) => (
          <div key={i} className="flex justify-between gap-1">
            {week.map((value, j) => (
              <div
                key={j}
                className="h-8 flex-1 rounded-sm transition-colors hover:bg-primary/20"
                style={{
                  backgroundColor: `hsl(var(--primary) / ${value * 8}%)`,
                }}
                title={`${value} hours on ${days[j]}`}
              />
            ))}
          </div>
        ))}
      </div>
      <div className="flex justify-between text-xs text-muted-foreground">
        <span>4 weeks ago</span>
        <span>Now</span>
      </div>
    </div>
  )
}

function GoalProgress({ title, current, target, unit }) {
  const percentage = Math.min(100, (current / target) * 100)

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium">{title}</span>
        <span className="text-sm text-muted-foreground">
          {current}/{target} {unit}
        </span>
      </div>
      <Progress value={percentage} className="h-2" />
    </div>
  )
}

function Achievement({ title, description, date }) {
  return (
    <div className="flex flex-col rounded-lg border bg-muted/50 p-4 transition-all hover:shadow-sm">
      <div className="mb-2 flex items-center gap-2">
        <div className="rounded-full bg-primary/10 p-1 text-primary">
          <Trophy className="h-4 w-4" />
        </div>
        <h3 className="font-medium">{title}</h3>
      </div>
      <p className="mb-2 flex-1 text-sm text-muted-foreground">{description}</p>
      <span className="text-xs text-muted-foreground">{date}</span>
    </div>
  )
}

function SubjectDistributionChart() {
  // Placeholder for a real chart
  return (
    <div className="flex h-48 items-end justify-between gap-2">
      <Bar label="Math" value={34} color="hsl(var(--primary))" />
      <Bar label="Physics" value={25} color="hsl(var(--primary) / 0.8)" />
      <Bar label="CS" value={23} color="hsl(var(--primary) / 0.6)" />
      <Bar label="English" value={10} color="hsl(var(--primary) / 0.4)" />
      <Bar label="History" value={8} color="hsl(var(--primary) / 0.3)" />
    </div>
  )
}

function Bar({ label, value, color }) {
  return (
    <div className="flex flex-1 flex-col items-center">
      <div
        className="w-full rounded-t-sm transition-all hover:opacity-80"
        style={{ height: `${value * 2}px`, backgroundColor: color }}
      />
      <div className="mt-2 text-xs">{label}</div>
      <div className="text-xs text-muted-foreground">{value}%</div>
    </div>
  )
}

function TimeStatCard({ title, value, percentage }) {
  return (
    <div className="rounded-lg border p-4 transition-all hover:shadow-sm">
      <h3 className="font-medium">{title}</h3>
      <div className="mt-2 text-2xl font-bold">{value}</div>
      <div className="mt-1 text-xs text-muted-foreground">{percentage}% of total</div>
    </div>
  )
}

function StudySessionHistory() {
  const sessions = [
    { id: 1, name: "Math Study Group", date: "Yesterday", duration: "1h 45m" },
    { id: 2, name: "Physics Problem Solving", date: "2 days ago", duration: "2h 15m" },
    { id: 3, name: "CS Project Coding", date: "5 days ago", duration: "3h 30m" },
    { id: 4, name: "English Essay Prep", date: "1 week ago", duration: "1h 20m" },
  ]

  return (
    <div className="space-y-4">
      {sessions.map((session) => (
        <div key={session.id} className="flex items-center justify-between rounded-lg border p-3">
          <div>
            <h4 className="font-medium">{session.name}</h4>
            <span className="text-sm text-muted-foreground">{session.date}</span>
          </div>
          <Badge variant="outline">{session.duration}</Badge>
        </div>
      ))}
    </div>
  )
}

function ProductivityHeatmap() {
  // Placeholder for a real heatmap
  const hours = ["6am", "9am", "12pm", "3pm", "6pm", "9pm"]
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]

  return (
    <div className="overflow-x-auto">
      <div className="min-w-[500px]">
        <div className="mb-2 grid grid-cols-7 gap-1">
          {days.map((day) => (
            <div key={day} className="text-center text-xs text-muted-foreground">
              {day}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1">
          {Array.from({ length: 7 }).map((_, dayIndex) => (
            <div key={dayIndex} className="space-y-1">
              {Array.from({ length: 6 }).map((_, hourIndex) => {
                // Generate random productivity level for demonstration
                const productivity = Math.floor(Math.random() * 10)
                return (
                  <div
                    key={hourIndex}
                    className="h-6 rounded-sm"
                    style={{
                      backgroundColor: `hsl(var(--primary) / ${productivity * 10}%)`,
                    }}
                    title={`${days[dayIndex]} at ${hours[hourIndex]}: ${productivity} productivity level`}
                  />
                )
              })}
            </div>
          ))}
        </div>
        <div className="mt-2 grid grid-cols-7 gap-1">
          {hours.map((hour, i) =>
            i % 2 === 0 ? (
              <div key={hour} className="col-span-2 text-center text-xs text-muted-foreground">
                {hour}
              </div>
            ) : i === 5 ? (
              <div key={hour} className="col-span-1 text-center text-xs text-muted-foreground">
                {hour}
              </div>
            ) : null,
          )}
        </div>
      </div>
    </div>
  )
}

function TaskCompletionChart() {
  // Placeholder for a real chart
  const weeks = ["Week 1", "Week 2", "Week 3", "Week 4"]
  const completed = [12, 15, 10, 18]
  const pending = [5, 3, 7, 2]

  return (
    <div className="space-y-8">
      <div className="flex h-48 items-end justify-between gap-4">
        {weeks.map((week, i) => (
          <div key={week} className="flex flex-1 flex-col items-center gap-1">
            <div className="flex w-full flex-col">
              <div
                className="w-full rounded-t-sm bg-red-400/20 transition-all hover:opacity-80"
                style={{ height: `${pending[i] * 5}px` }}
              />
              <div
                className="w-full bg-primary/70 transition-all hover:opacity-80"
                style={{ height: `${completed[i] * 5}px` }}
              />
            </div>
            <div className="mt-2 text-xs">{week}</div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-center gap-6">
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 rounded-sm bg-primary/70" />
          <span className="text-xs">Completed</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 rounded-sm bg-red-400/20" />
          <span className="text-xs">Pending</span>
        </div>
      </div>
    </div>
  )
}

function TaskCategoriesChart() {
  // Placeholder for a real chart
  const categories = [
    { name: "Homework", percentage: 45, color: "hsl(var(--primary))" },
    { name: "Exam Prep", percentage: 30, color: "hsl(var(--primary) / 0.7)" },
    { name: "Projects", percentage: 15, color: "hsl(var(--primary) / 0.5)" },
    { name: "Reading", percentage: 10, color: "hsl(var(--primary) / 0.3)" },
  ]

  return (
    <div className="space-y-6">
      <div className="relative h-48 w-48 mx-auto">
        <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
          {
            categories.reduce(
              (acc, category, i) => {
                const prevTotal = acc.total
                const newTotal = prevTotal + category.percentage

                const x1 = 50 + 40 * Math.cos((2 * Math.PI * prevTotal) / 100)
                const y1 = 50 + 40 * Math.sin((2 * Math.PI * prevTotal) / 100)

                const x2 = 50 + 40 * Math.cos((2 * Math.PI * newTotal) / 100)
                const y2 = 50 + 40 * Math.sin((2 * Math.PI * newTotal) / 100)

                const largeArcFlag = category.percentage > 50 ? 1 : 0

                const pathData = `
              M 50 50
              L ${x1} ${y1}
              A 40 40 0 ${largeArcFlag} 1 ${x2} ${y2}
              Z
            `

                acc.paths.push(
                  <path key={i} d={pathData} fill={category.color} className="transition-opacity hover:opacity-80" />,
                )

                acc.total = newTotal
                return acc
              },
              { paths: [], total: 0 },
            ).paths
          }
        </svg>
      </div>

      <div className="grid grid-cols-2 gap-2">
        {categories.map((category) => (
          <div key={category.name} className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-sm" style={{ backgroundColor: category.color }} />
            <span className="text-xs">
              {category.name} ({category.percentage}%)
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

function RecentTasksList() {
  const tasks = [
    { id: 1, name: "Complete math assignment", date: "Yesterday", category: "Homework" },
    { id: 2, name: "Read chapter 5 of textbook", date: "2 days ago", category: "Reading" },
    { id: 3, name: "Prepare for presentation", date: "3 days ago", category: "Projects" },
    { id: 4, name: "Practice quiz problems", date: "5 days ago", category: "Exam Prep" },
    { id: 5, name: "Write essay outline", date: "1 week ago", category: "Homework" },
  ]

  return (
    <div className="space-y-4">
      {tasks.map((task) => (
        <div key={task.id} className="flex items-center justify-between rounded-lg border p-3">
          <div>
            <h4 className="font-medium">{task.name}</h4>
            <span className="text-sm text-muted-foreground">{task.date}</span>
          </div>
          <Badge variant="outline">{task.category}</Badge>
        </div>
      ))}
    </div>
  )
}

function AchievementCard({ title, description, progress, current, max }) {
  return (
    <div className="rounded-lg border p-4 transition-all hover:shadow-sm">
      <div className="mb-3 flex items-center gap-2">
        <div className="rounded-full bg-primary/10 p-1 text-primary">
          <Trophy className="h-4 w-4" />
        </div>
        <h3 className="font-medium">{title}</h3>
      </div>
      <p className="mb-3 text-sm text-muted-foreground">{description}</p>
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs text-muted-foreground">{current}</span>
          <span className="text-xs text-muted-foreground">{max}</span>
        </div>
        <Progress value={progress} className="h-2" />
      </div>
    </div>
  )
}

function RewardHistory() {
  const rewards = [
    { id: 1, name: "Coffee Shop Voucher", points: -500, date: "2 weeks ago", status: "Redeemed" },
    { id: 2, name: "Study Streak", points: 100, date: "3 weeks ago", status: "Earned" },
    { id: 3, name: "Task Master Badge", points: 150, date: "1 month ago", status: "Earned" },
    { id: 4, name: "Perfect Week Badge", points: 200, date: "1 month ago", status: "Earned" },
    { id: 5, name: "Premium Week", points: -750, date: "2 months ago", status: "Redeemed" },
  ]

  return (
    <div className="space-y-4">
      {rewards.map((reward) => (
        <div key={reward.id} className="flex items-center justify-between rounded-lg border p-3">
          <div>
            <h4 className="font-medium">{reward.name}</h4>
            <span className="text-sm text-muted-foreground">{reward.date}</span>
          </div>
          <div className="flex items-center gap-2">
            <Badge
              variant={reward.points > 0 ? "outline" : "secondary"}
              className={
                reward.points > 0
                  ? "bg-green-500/20 text-green-600 dark:bg-green-500/10 dark:text-green-400"
                  : "bg-primary/20 text-primary dark:bg-primary/10"
              }
            >
              {reward.points > 0 ? "+" : ""}
              {reward.points} points
            </Badge>
            <span className="text-xs text-muted-foreground">{reward.status}</span>
          </div>
        </div>
      ))}
    </div>
  )
}

