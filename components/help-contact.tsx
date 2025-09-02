"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { MessageSquare, Mail, Phone, Clock, AlertCircle, CheckCircle2 } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

export function HelpContact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    category: "",
    message: "",
  })

  const [formStatus, setFormStatus] = useState<"idle" | "submitting" | "success" | "error">("idle")

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Validate form
    if (!formData.name || !formData.email || !formData.subject || !formData.category || !formData.message) {
      setFormStatus("error")
      return
    }

    // Submit form
    setFormStatus("submitting")

    // Simulate API call
    setTimeout(() => {
      setFormStatus("success")
      // Reset form after success
      setFormData({
        name: "",
        email: "",
        subject: "",
        category: "",
        message: "",
      })
    }, 1500)
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold mb-4">Contact Support</h2>
        <p className="text-sm text-muted-foreground mb-6">
          Get in touch with our support team for personalized assistance
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <h3 className="text-lg font-medium mb-4">Contact Information</h3>

          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="rounded-full bg-primary/10 p-2 text-primary mt-0.5">
                <Mail className="h-4 w-4" />
              </div>
              <div>
                <h4 className="font-medium">Email Support</h4>
                <p className="text-sm text-muted-foreground mb-1">For general inquiries and support</p>
                <a href="mailto:support@pomodoroom.com" className="text-sm text-primary hover:underline">
                  support@pomodoroom.com
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="rounded-full bg-primary/10 p-2 text-primary mt-0.5">
                <MessageSquare className="h-4 w-4" />
              </div>
              <div>
                <h4 className="font-medium">Live Chat</h4>
                <p className="text-sm text-muted-foreground mb-1">Chat with our support team in real-time</p>
                <Button variant="link" className="h-auto p-0 text-sm">
                  Start a chat session
                </Button>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="rounded-full bg-primary/10 p-2 text-primary mt-0.5">
                <Phone className="h-4 w-4" />
              </div>
              <div>
                <h4 className="font-medium">Phone Support</h4>
                <p className="text-sm text-muted-foreground mb-1">Available for premium subscribers</p>
                <p className="text-sm">+1 (800) 123-4567</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="rounded-full bg-primary/10 p-2 text-primary mt-0.5">
                <Clock className="h-4 w-4" />
              </div>
              <div>
                <h4 className="font-medium">Support Hours</h4>
                <p className="text-sm text-muted-foreground mb-1">When we're available to help</p>
                <p className="text-sm">Monday - Friday: 9am - 8pm EST</p>
                <p className="text-sm">Saturday: 10am - 6pm EST</p>
                <p className="text-sm">Sunday: Closed</p>
              </div>
            </div>
          </div>

          <Separator className="my-6" />

          <div className="rounded-lg border p-4">
            <h4 className="font-medium mb-2">Expected Response Times</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center justify-between">
                <span>Email Support:</span>
                <span className="text-muted-foreground">Within 24 hours</span>
              </li>
              <li className="flex items-center justify-between">
                <span>Live Chat:</span>
                <span className="text-muted-foreground">Immediate to 15 minutes</span>
              </li>
              <li className="flex items-center justify-between">
                <span>Phone Support:</span>
                <span className="text-muted-foreground">5-10 minute wait time</span>
              </li>
            </ul>
          </div>
        </div>

        <div>
          <h3 className="text-lg font-medium mb-4">Contact Form</h3>

          {formStatus === "success" ? (
            <Alert className="bg-green-500/10 text-green-600 dark:bg-green-500/20 dark:text-green-400">
              <CheckCircle2 className="h-4 w-4" />
              <AlertTitle>Message Sent</AlertTitle>
              <AlertDescription>
                Thank you for contacting us! We've received your message and will respond shortly.
              </AlertDescription>
            </Alert>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {formStatus === "error" && (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>Please fill in all required fields.</AlertDescription>
                </Alert>
              )}

              <div className="grid gap-2">
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => handleInputChange("name", e.target.value)}
                  required
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  required
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="subject">Subject</Label>
                <Input
                  id="subject"
                  value={formData.subject}
                  onChange={(e) => handleInputChange("subject", e.target.value)}
                  required
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="category">Category</Label>
                <Select
                  value={formData.category}
                  onValueChange={(value) => handleInputChange("category", value)}
                  required
                >
                  <SelectTrigger id="category">
                    <SelectValue placeholder="Select a category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="account">Account Issues</SelectItem>
                    <SelectItem value="billing">Billing & Payments</SelectItem>
                    <SelectItem value="technical">Technical Problems</SelectItem>
                    <SelectItem value="feature">Feature Request</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid gap-2">
                <Label htmlFor="message">Message</Label>
                <Textarea
                  id="message"
                  rows={5}
                  value={formData.message}
                  onChange={(e) => handleInputChange("message", e.target.value)}
                  required
                />
              </div>

              <Button type="submit" className="w-full" disabled={formStatus === "submitting"}>
                {formStatus === "submitting" ? "Sending..." : "Send Message"}
              </Button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}

