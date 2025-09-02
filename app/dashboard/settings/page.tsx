"use client"

import { useState } from "react"
import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardNav } from "@/components/dashboard-nav"
import { SettingsNav } from "@/components/settings-nav"
import { AccountSettings } from "@/components/settings/account-settings"
import { NotificationSettings } from "@/components/settings/notification-settings"
import { AppearanceSettings } from "@/components/settings/appearance-settings"
import { PrivacySettings } from "@/components/settings/privacy-settings"
import { IntegrationSettings } from "@/components/settings/integration-settings"
import { Card, CardContent } from "@/components/ui/card"

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("account")

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted">
      <DashboardHeader />
      <div className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <DashboardNav activeItem="settings" />
          </div>
          <div className="lg:col-span-9">
            <div className="mb-6">
              <h1 className="text-2xl font-bold">Settings</h1>
              <p className="text-muted-foreground">Customize your PomodoRoom experience</p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
              <div className="md:col-span-3">
                <SettingsNav activeTab={activeTab} setActiveTab={setActiveTab} />
              </div>
              <div className="md:col-span-9">
                <Card className="backdrop-blur-sm transition-all hover:shadow-md dark:bg-card/50">
                  <CardContent className="p-6">
                    {activeTab === "account" && <AccountSettings />}
                    {activeTab === "notifications" && <NotificationSettings />}
                    {activeTab === "appearance" && <AppearanceSettings />}
                    {activeTab === "privacy" && <PrivacySettings />}
                    {activeTab === "integrations" && <IntegrationSettings />}
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

