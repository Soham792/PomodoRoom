"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"
import { Calendar, Link2, ExternalLink, Check, X, Plus, RefreshCw, Video, Cloud, FileText } from "lucide-react"
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

export function IntegrationSettings() {
  const [integrations, setIntegrations] = useState([
    {
      id: "google-calendar",
      name: "Google Calendar",
      icon: <Calendar className="h-5 w-5" />,
      description: "Sync your study sessions with Google Calendar",
      connected: true,
      lastSynced: "2 hours ago",
    },
    {
      id: "google-meet",
      name: "Google Meet",
      icon: <Video className="h-5 w-5" />,
      description: "Create and join study rooms with Google Meet",
      connected: true,
      lastSynced: "1 day ago",
    },
    {
      id: "google-drive",
      name: "Google Drive",
      icon: <Cloud className="h-5 w-5" />,
      description: "Store and share study materials",
      connected: false,
      lastSynced: null,
    },
    {
      id: "notion",
      name: "Notion",
      icon: <FileText className="h-5 w-5" />,
      description: "Sync your tasks with Notion",
      connected: false,
      lastSynced: null,
    },
  ])

  const [showConnectDialog, setShowConnectDialog] = useState(false)
  const [selectedIntegration, setSelectedIntegration] = useState<string | null>(null)

  const toggleIntegration = (id: string) => {
    setIntegrations((prev) =>
      prev.map((integration) =>
        integration.id === id
          ? { ...integration, connected: !integration.connected, lastSynced: integration.connected ? null : "Just now" }
          : integration,
      ),
    )
  }

  const handleConnect = (id: string) => {
    setSelectedIntegration(id)
    setShowConnectDialog(true)
  }

  const confirmConnect = () => {
    if (selectedIntegration) {
      toggleIntegration(selectedIntegration)
      setShowConnectDialog(false)
      setSelectedIntegration(null)
    }
  }

  const syncIntegration = (id: string) => {
    setIntegrations((prev) =>
      prev.map((integration) => (integration.id === id ? { ...integration, lastSynced: "Just now" } : integration)),
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold mb-4">Integrations</h2>
        <p className="text-sm text-muted-foreground mb-6">Connect PomodoRoom with your favorite apps and services</p>
      </div>

      <div className="grid gap-4">
        {integrations.map((integration) => (
          <Card key={integration.id} className="backdrop-blur-sm transition-all hover:shadow-md dark:bg-card/50">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="rounded-full bg-primary/10 p-2 text-primary">{integration.icon}</div>
                  <CardTitle className="text-lg">{integration.name}</CardTitle>
                </div>
                <Switch
                  checked={integration.connected}
                  onCheckedChange={() => {
                    if (!integration.connected) {
                      handleConnect(integration.id)
                    } else {
                      toggleIntegration(integration.id)
                    }
                  }}
                />
              </div>
              <CardDescription>{integration.description}</CardDescription>
            </CardHeader>
            <CardFooter className="pt-2">
              <div className="flex w-full items-center justify-between">
                <div>
                  {integration.connected ? (
                    <Badge
                      variant="outline"
                      className="gap-1 bg-green-500/10 text-green-600 dark:bg-green-500/20 dark:text-green-400"
                    >
                      <Check className="h-3 w-3" />
                      Connected
                    </Badge>
                  ) : (
                    <Badge variant="outline" className="gap-1">
                      <X className="h-3 w-3" />
                      Not connected
                    </Badge>
                  )}
                </div>
                {integration.connected && (
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground">Last synced: {integration.lastSynced}</span>
                    <Button variant="ghost" size="icon" onClick={() => syncIntegration(integration.id)}>
                      <RefreshCw className="h-4 w-4" />
                    </Button>
                  </div>
                )}
              </div>
            </CardFooter>
          </Card>
        ))}
      </div>

      <Separator />

      <div>
        <h3 className="text-lg font-medium mb-4">Add New Integration</h3>
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline" className="gap-2">
              <Plus className="h-4 w-4" />
              Add Integration
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Integration</DialogTitle>
              <DialogDescription>Connect PomodoRoom with additional services</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="rounded-lg border p-4 cursor-pointer hover:border-primary transition-colors">
                <div className="flex items-center gap-3">
                  <div className="rounded-full bg-primary/10 p-2 text-primary">
                    <Calendar className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-medium">Microsoft Outlook</h4>
                    <p className="text-sm text-muted-foreground">Sync your calendar and emails</p>
                  </div>
                </div>
              </div>

              <div className="rounded-lg border p-4 cursor-pointer hover:border-primary transition-colors">
                <div className="flex items-center gap-3">
                  <div className="rounded-full bg-primary/10 p-2 text-primary">
                    <FileText className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-medium">Evernote</h4>
                    <p className="text-sm text-muted-foreground">Sync your notes and study materials</p>
                  </div>
                </div>
              </div>

              <div className="rounded-lg border p-4 cursor-pointer hover:border-primary transition-colors">
                <div className="flex items-center gap-3">
                  <div className="rounded-full bg-primary/10 p-2 text-primary">
                    <Link2 className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-medium">Slack</h4>
                    <p className="text-sm text-muted-foreground">Connect with your study groups on Slack</p>
                  </div>
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline">View All Integrations</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Connect Integration Dialog */}
      <Dialog open={showConnectDialog} onOpenChange={setShowConnectDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Connect Integration</DialogTitle>
            <DialogDescription>You'll be redirected to authorize PomodoRoom to access your account</DialogDescription>
          </DialogHeader>

          <div className="py-4">
            <div className="rounded-lg border p-4">
              <div className="flex items-center gap-3 mb-4">
                <div className="rounded-full bg-primary/10 p-2 text-primary">
                  {integrations.find((i) => i.id === selectedIntegration)?.icon}
                </div>
                <div>
                  <h4 className="font-medium">{integrations.find((i) => i.id === selectedIntegration)?.name}</h4>
                  <p className="text-sm text-muted-foreground">
                    {integrations.find((i) => i.id === selectedIntegration)?.description}
                  </p>
                </div>
              </div>

              <p className="text-sm text-muted-foreground mb-4">By connecting, you allow PomodoRoom to:</p>

              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-green-500" />
                  <span>Access your account information</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-green-500" />
                  <span>Sync data between services</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-green-500" />
                  <span>Create and modify entries</span>
                </li>
              </ul>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowConnectDialog(false)}>
              Cancel
            </Button>
            <Button onClick={confirmConnect} className="gap-2">
              <ExternalLink className="h-4 w-4" />
              Authorize Connection
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

