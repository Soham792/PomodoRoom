"use client"

import type React from "react"

import { useState } from "react"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { AlertCircle, CheckCircle2, MessageCircle, Bug, Lightbulb, ThumbsUp } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"

export function HelpFeedback() {
  const [activeTab, setActiveTab] = useState("feedback")
  const [feedbackData, setFeedbackData] = useState({
    type: "",
    subject: "",
    details: "",
    rating: "",
  })

  const [bugReportData, setBugReportData] = useState({
    feature: "",
    browser: "",
    device: "",
    steps: "",
    expected: "",
    actual: "",
  })

  const [featureRequestData, setFeatureRequestData] = useState({
    title: "",
    description: "",
    useCase: "",
    priority: "",
  })

  const [formStatus, setFormStatus] = useState<"idle" | "submitting" | "success" | "error">("idle")

  const handleFeedbackChange = (field: string, value: string) => {
    setFeedbackData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const handleBugReportChange = (field: string, value: string) => {
    setBugReportData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const handleFeatureRequestChange = (field: string, value: string) => {
    setFeatureRequestData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const handleFeedbackSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Validate form
    if (!feedbackData.type || !feedbackData.subject || !feedbackData.details) {
      setFormStatus("error")
      return
    }

    // Submit form
    setFormStatus("submitting")

    // Simulate API call
    setTimeout(() => {
      setFormStatus("success")
      // Reset form after success
      setFeedbackData({
        type: "",
        subject: "",
        details: "",
        rating: "",
      })
    }, 1500)
  }

  const handleBugReportSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Validate form
    if (!bugReportData.feature || !bugReportData.steps || !bugReportData.actual) {
      setFormStatus("error")
      return
    }

    // Submit form
    setFormStatus("submitting")

    // Simulate API call
    setTimeout(() => {
      setFormStatus("success")
      // Reset form after success
      setBugReportData({
        feature: "",
        browser: "",
        device: "",
        steps: "",
        expected: "",
        actual: "",
      })
    }, 1500)
  }

  const handleFeatureRequestSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Validate form
    if (!featureRequestData.title || !featureRequestData.description) {
      setFormStatus("error")
      return
    }

    // Submit form
    setFormStatus("submitting")

    // Simulate API call
    setTimeout(() => {
      setFormStatus("success")
      // Reset form after success
      setFeatureRequestData({
        title: "",
        description: "",
        useCase: "",
        priority: "",
      })
    }, 1500)
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold mb-4">Feedback & Suggestions</h2>
        <p className="text-sm text-muted-foreground mb-6">
          Help us improve PomodoRoom by sharing your thoughts and ideas
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="feedback" className="flex items-center gap-1">
            <MessageCircle className="h-4 w-4" />
            <span>General Feedback</span>
          </TabsTrigger>
          <TabsTrigger value="bug" className="flex items-center gap-1">
            <Bug className="h-4 w-4" />
            <span>Report a Bug</span>
          </TabsTrigger>
          <TabsTrigger value="feature" className="flex items-center gap-1">
            <Lightbulb className="h-4 w-4" />
            <span>Feature Request</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="feedback" className="mt-6">
          {formStatus === "success" ? (
            <Alert className="bg-green-500/10 text-green-600 dark:bg-green-500/20 dark:text-green-400">
              <CheckCircle2 className="h-4 w-4" />
              <AlertTitle>Feedback Submitted</AlertTitle>
              <AlertDescription>
                Thank you for your feedback! We appreciate your input and will use it to improve PomodoRoom.
              </AlertDescription>
            </Alert>
          ) : (
            <form onSubmit={handleFeedbackSubmit} className="space-y-4">
              {formStatus === "error" && (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>Please fill in all required fields.</AlertDescription>
                </Alert>
              )}

              <div className="grid gap-2">
                <Label htmlFor="feedback-type">Feedback Type</Label>
                <Select
                  value={feedbackData.type}
                  onValueChange={(value) => handleFeedbackChange("type", value)}
                  required
                >
                  <SelectTrigger id="feedback-type">
                    <SelectValue placeholder="Select feedback type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="praise">Praise</SelectItem>
                    <SelectItem value="suggestion">Suggestion</SelectItem>
                    <SelectItem value="complaint">Complaint</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid gap-2">
                <Label htmlFor="feedback-subject">Subject</Label>
                <Input
                  id="feedback-subject"
                  value={feedbackData.subject}
                  onChange={(e) => handleFeedbackChange("subject", e.target.value)}
                  required
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="feedback-details">Details</Label>
                <Textarea
                  id="feedback-details"
                  rows={5}
                  value={feedbackData.details}
                  onChange={(e) => handleFeedbackChange("details", e.target.value)}
                  required
                  placeholder="Please share your thoughts, experiences, or suggestions..."
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="feedback-rating">How would you rate your experience with PomodoRoom?</Label>
                <Select value={feedbackData.rating} onValueChange={(value) => handleFeedbackChange("rating", value)}>
                  <SelectTrigger id="feedback-rating">
                    <SelectValue placeholder="Select a rating (optional)" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="5">Excellent (5/5)</SelectItem>
                    <SelectItem value="4">Good (4/5)</SelectItem>
                    <SelectItem value="3">Average (3/5)</SelectItem>
                    <SelectItem value="2">Below Average (2/5)</SelectItem>
                    <SelectItem value="1">Poor (1/5)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button type="submit" className="w-full" disabled={formStatus === "submitting"}>
                {formStatus === "submitting" ? "Submitting..." : "Submit Feedback"}
              </Button>
            </form>
          )}
        </TabsContent>

        <TabsContent value="bug" className="mt-6">
          {formStatus === "success" ? (
            <Alert className="bg-green-500/10 text-green-600 dark:bg-green-500/20 dark:text-green-400">
              <CheckCircle2 className="h-4 w-4" />
              <AlertTitle>Bug Report Submitted</AlertTitle>
              <AlertDescription>
                Thank you for reporting this issue! Our team will investigate and work on a fix.
              </AlertDescription>
            </Alert>
          ) : (
            <form onSubmit={handleBugReportSubmit} className="space-y-4">
              {formStatus === "error" && (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>Please fill in all required fields.</AlertDescription>
                </Alert>
              )}

              <div className="grid gap-2">
                <Label htmlFor="bug-feature">Where did you encounter the bug?</Label>
                <Select
                  value={bugReportData.feature}
                  onValueChange={(value) => handleBugReportChange("feature", value)}
                  required
                >
                  <SelectTrigger id="bug-feature">
                    <SelectValue placeholder="Select a feature" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pomodoro">Pomodoro Timer</SelectItem>
                    <SelectItem value="tasks">Task Manager</SelectItem>
                    <SelectItem value="study-rooms">Study Rooms</SelectItem>
                    <SelectItem value="messaging">Messaging</SelectItem>
                    <SelectItem value="rewards">Rewards System</SelectItem>
                    <SelectItem value="settings">Settings</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="grid gap-2">
                  <Label htmlFor="bug-browser">Browser</Label>
                  <Input
                    id="bug-browser"
                    placeholder="e.g., Chrome, Firefox, Safari"
                    value={bugReportData.browser}
                    onChange={(e) => handleBugReportChange("browser", e.target.value)}
                  />
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="bug-device">Device</Label>
                  <Input
                    id="bug-device"
                    placeholder="e.g., Windows PC, iPhone, MacBook"
                    value={bugReportData.device}
                    onChange={(e) => handleBugReportChange("device", e.target.value)}
                  />
                </div>
              </div>

              <div className="grid gap-2">
                <Label htmlFor="bug-steps">Steps to Reproduce</Label>
                <Textarea
                  id="bug-steps"
                  rows={3}
                  value={bugReportData.steps}
                  onChange={(e) => handleBugReportChange("steps", e.target.value)}
                  required
                  placeholder="1. Go to... 2. Click on... 3. Observe..."
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="bug-expected">Expected Behavior</Label>
                <Textarea
                  id="bug-expected"
                  rows={2}
                  value={bugReportData.expected}
                  onChange={(e) => handleBugReportChange("expected", e.target.value)}
                  placeholder="What should have happened?"
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="bug-actual">Actual Behavior</Label>
                <Textarea
                  id="bug-actual"
                  rows={3}
                  value={bugReportData.actual}
                  onChange={(e) => handleBugReportChange("actual", e.target.value)}
                  required
                  placeholder="What actually happened? Include any error messages."
                />
              </div>

              <Button type="submit" className="w-full" disabled={formStatus === "submitting"}>
                {formStatus === "submitting" ? "Submitting..." : "Submit Bug Report"}
              </Button>
            </form>
          )}
        </TabsContent>

        <TabsContent value="feature" className="mt-6">
          {formStatus === "success" ? (
            <Alert className="bg-green-500/10 text-green-600 dark:bg-green-500/20 dark:text-green-400">
              <CheckCircle2 className="h-4 w-4" />
              <AlertTitle>Feature Request Submitted</AlertTitle>
              <AlertDescription>
                Thank you for your suggestion! We'll review your idea and consider it for future updates.
              </AlertDescription>
            </Alert>
          ) : (
            <form onSubmit={handleFeatureRequestSubmit} className="space-y-4">
              {formStatus === "error" && (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>Please fill in all required fields.</AlertDescription>
                </Alert>
              )}

              <div className="grid gap-2">
                <Label htmlFor="feature-title">Feature Title</Label>
                <Input
                  id="feature-title"
                  value={featureRequestData.title}
                  onChange={(e) => handleFeatureRequestChange("title", e.target.value)}
                  required
                  placeholder="A short, descriptive title for your feature idea"
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="feature-description">Feature Description</Label>
                <Textarea
                  id="feature-description"
                  rows={4}
                  value={featureRequestData.description}
                  onChange={(e) => handleFeatureRequestChange("description", e.target.value)}
                  required
                  placeholder="Describe the feature in detail. What would it do? How would it work?"
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="feature-usecase">Use Case</Label>
                <Textarea
                  id="feature-usecase"
                  rows={3}
                  value={featureRequestData.useCase}
                  onChange={(e) => handleFeatureRequestChange("useCase", e.target.value)}
                  placeholder="How would this feature benefit users? When would they use it?"
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="feature-priority">Priority</Label>
                <Select
                  value={featureRequestData.priority}
                  onValueChange={(value) => handleFeatureRequestChange("priority", value)}
                >
                  <SelectTrigger id="feature-priority">
                    <SelectValue placeholder="How important is this feature? (optional)" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="critical">Critical - Can't use the app without it</SelectItem>
                    <SelectItem value="high">High - Would significantly improve the experience</SelectItem>
                    <SelectItem value="medium">Medium - Would be a nice addition</SelectItem>
                    <SelectItem value="low">Low - Just an idea for consideration</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button type="submit" className="w-full" disabled={formStatus === "submitting"}>
                {formStatus === "submitting" ? "Submitting..." : "Submit Feature Request"}
              </Button>
            </form>
          )}
        </TabsContent>
      </Tabs>

      <Separator className="my-6" />

      <div className="rounded-lg border p-4 bg-muted/30">
        <div className="flex items-center gap-2 mb-2">
          <ThumbsUp className="h-5 w-5 text-primary" />
          <h3 className="font-medium">Your Feedback Matters</h3>
        </div>
        <p className="text-sm text-muted-foreground">
          We're constantly working to improve PomodoRoom based on user feedback. Your suggestions and reports help us
          prioritize features and fix issues that matter most to our community.
        </p>
      </div>
    </div>
  )
}

