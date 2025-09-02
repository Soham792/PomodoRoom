"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { AlertTriangle, Wifi, Clock, MessageSquare, ChevronRight, ArrowLeft } from "lucide-react"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

interface HelpTroubleshootingProps {
  searchQuery: string
}

// Export the component directly
export default function HelpTroubleshooting({ searchQuery }: HelpTroubleshootingProps) {
  const [selectedIssue, setSelectedIssue] = useState<string | null>(null)

  const troubleshootingIssues = [
    {
      id: "connection",
      title: "Connection Issues",
      icon: <Wifi className="h-5 w-5" />,
      description: "Troubleshoot problems with connecting to PomodoRoom",
      content: (
        <div className="space-y-4">
          <h2 className="text-2xl font-bold">Connection Issues</h2>
          <p>If you're having trouble connecting to PomodoRoom, try these troubleshooting steps:</p>

          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="check-internet">
              <AccordionTrigger>Check your internet connection</AccordionTrigger>
              <AccordionContent>
                <ol className="list-decimal list-inside space-y-2">
                  <li>Make sure your device is connected to the internet</li>
                  <li>Try loading another website to verify your connection</li>
                  <li>Reset your router if necessary</li>
                  <li>Try switching from Wi-Fi to mobile data or vice versa</li>
                </ol>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="refresh-page">
              <AccordionTrigger>Refresh the page</AccordionTrigger>
              <AccordionContent>
                <p>Sometimes a simple refresh can resolve connection issues:</p>
                <ul className="list-disc list-inside space-y-2">
                  <li>Click the refresh button in your browser</li>
                  <li>Or press Ctrl+R (Windows/Linux) or Cmd+R (Mac)</li>
                  <li>Try a hard refresh with Ctrl+Shift+R or Cmd+Shift+R</li>
                </ul>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="clear-cache">
              <AccordionTrigger>Clear your browser cache</AccordionTrigger>
              <AccordionContent>
                <p>Clearing your cache can help resolve loading issues:</p>
                <ol className="list-decimal list-inside space-y-2">
                  <li>Open your browser settings</li>
                  <li>Find the privacy or history section</li>
                  <li>Select "Clear browsing data" or similar</li>
                  <li>Choose to clear cache and cookies</li>
                  <li>Refresh PomodoRoom and try again</li>
                </ol>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="try-different-browser">
              <AccordionTrigger>Try a different browser</AccordionTrigger>
              <AccordionContent>
                <p>If the issue persists, try using a different browser:</p>
                <ul className="list-disc list-inside space-y-2">
                  <li>Chrome, Firefox, Safari, and Edge are all supported</li>
                  <li>Make sure your browser is updated to the latest version</li>
                  <li>Disable browser extensions that might interfere</li>
                </ul>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="check-firewall">
              <AccordionTrigger>Check firewall or network restrictions</AccordionTrigger>
              <AccordionContent>
                <p>Your network might be blocking PomodoRoom:</p>
                <ul className="list-disc list-inside space-y-2">
                  <li>Check if you're on a restricted network (school, work, etc.)</li>
                  <li>Temporarily disable your firewall to test</li>
                  <li>Ask your network administrator to whitelist PomodoRoom domains</li>
                </ul>
              </AccordionContent>
            </AccordionItem>
          </Accordion>

          <div className="rounded-lg border p-4 mt-6">
            <h3 className="text-lg font-medium mb-2 flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-yellow-500" />
              Still having issues?
            </h3>
            <p className="mb-4">
              If you've tried all these steps and still can't connect, please contact our support team with the
              following information:
            </p>
            <ul className="list-disc list-inside space-y-2">
              <li>Your device and operating system</li>
              <li>Browser name and version</li>
              <li>Any error messages you're seeing</li>
              <li>Steps you've already tried</li>
            </ul>
          </div>
        </div>
      ),
    },
    {
      id: "timer",
      title: "Timer Problems",
      icon: <Clock className="h-5 w-5" />,
      description: "Fix issues with the Pomodoro timer",
      content: (
        <div className="space-y-4">
          <h2 className="text-2xl font-bold">Timer Problems</h2>
          <p>If you're experiencing issues with the Pomodoro timer, try these solutions:</p>

          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="timer-not-starting">
              <AccordionTrigger>Timer won't start</AccordionTrigger>
              <AccordionContent>
                <ol className="list-decimal list-inside space-y-2">
                  <li>Check if you have any browser notifications blocked</li>
                  <li>Make sure JavaScript is enabled in your browser</li>
                  <li>Try refreshing the page</li>
                  <li>Check if your browser is in power-saving mode</li>
                  <li>Ensure you're clicking the play button and not the settings icon</li>
                </ol>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="timer-inaccurate">
              <AccordionTrigger>Timer is inaccurate or skipping seconds</AccordionTrigger>
              <AccordionContent>
                <p>Timer inaccuracy can be caused by several factors:</p>
                <ul className="list-disc list-inside space-y-2">
                  <li>Browser throttling background tabs (keep the tab active)</li>
                  <li>System going to sleep or power-saving mode</li>
                  <li>Heavy CPU usage from other applications</li>
                  <li>Browser extensions interfering with JavaScript timers</li>
                </ul>
                <p className="mt-2">Try these solutions:</p>
                <ul className="list-disc list-inside space-y-2">
                  <li>Keep the PomodoRoom tab in focus</li>
                  <li>Disable power-saving features during study sessions</li>
                  <li>Close resource-intensive applications</li>
                  <li>Temporarily disable browser extensions</li>
                </ul>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      ),
    },
    {
      id: "messaging",
      title: "Messaging Problems",
      icon: <MessageSquare className="h-5 w-5" />,
      description: "Fix issues with chat and messaging features",
      content: (
        <div className="space-y-4">
          <h2 className="text-2xl font-bold">Messaging Problems</h2>
          <p>If you're experiencing issues with the chat or messaging features, try these solutions:</p>

          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="messages-not-sending">
              <AccordionTrigger>Messages not sending</AccordionTrigger>
              <AccordionContent>
                <p>If your messages aren't being sent:</p>
                <ol className="list-decimal list-inside space-y-2">
                  <li>Check your internet connection</li>
                  <li>Refresh the page and try again</li>
                  <li>Make sure you're pressing Enter or clicking the send button</li>
                </ol>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      ),
    },
  ]

  // Filter issues based on search query
  const filteredIssues = searchQuery
    ? troubleshootingIssues.filter(
        (issue) =>
          issue.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          issue.description.toLowerCase().includes(searchQuery.toLowerCase()),
      )
    : troubleshootingIssues

  if (selectedIssue) {
    const issue = troubleshootingIssues.find((i) => i.id === selectedIssue)

    if (!issue) {
      return <div>Issue not found</div>
    }

    return (
      <div className="space-y-6">
        <Button variant="ghost" onClick={() => setSelectedIssue(null)} className="mb-4 -ml-2">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Troubleshooting
        </Button>

        {issue.content}
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold mb-4">Troubleshooting</h2>
        <p className="text-sm text-muted-foreground mb-6">Solve common problems and technical issues</p>
      </div>

      {filteredIssues.length > 0 ? (
        <div className="grid gap-4">
          {filteredIssues.map((issue) => (
            <div
              key={issue.id}
              className="flex items-center justify-between rounded-lg border p-4 cursor-pointer hover:border-primary transition-colors"
              onClick={() => setSelectedIssue(issue.id)}
            >
              <div className="flex items-center gap-3">
                <div className="rounded-full bg-primary/10 p-2 text-primary">{issue.icon}</div>
                <div>
                  <h3 className="font-medium">{issue.title}</h3>
                  <p className="text-sm text-muted-foreground">{issue.description}</p>
                </div>
              </div>
              <ChevronRight className="h-5 w-5 text-muted-foreground" />
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-10 text-center">
          <div className="rounded-full bg-muted p-3 mb-4">
            <AlertTriangle className="h-6 w-6 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-medium mb-2">No issues found</h3>
          <p className="text-muted-foreground">Try a different search term or browse all troubleshooting topics</p>
        </div>
      )}
    </div>
  )
}

