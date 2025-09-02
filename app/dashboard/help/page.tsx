"use client"

import { useState } from "react"
import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardNav } from "@/components/dashboard-nav"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { HelpGuides } from "@/components/help/help-guides"
import { HelpFAQ } from "@/components/help/help-faq"
import HelpTroubleshooting from "@/components/help/help-troubleshooting"
import { HelpContact } from "@/components/help/help-contact"
import { HelpFeedback } from "@/components/help/help-feedback"
import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"

export default function HelpPage() {
  const [activeTab, setActiveTab] = useState("guides")
  const [searchQuery, setSearchQuery] = useState("")

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted">
      <DashboardHeader />
      <div className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <DashboardNav activeItem="help" />
          </div>
          <div className="lg:col-span-9">
            <div className="mb-6">
              <h1 className="text-2xl font-bold">Help & Support</h1>
              <p className="text-muted-foreground">Find answers and get assistance</p>
            </div>

            <div className="mb-6 relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search for help topics..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>

            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-5">
                <TabsTrigger value="guides">Guides</TabsTrigger>
                <TabsTrigger value="faq">FAQ</TabsTrigger>
                <TabsTrigger value="troubleshooting">Troubleshooting</TabsTrigger>
                <TabsTrigger value="contact">Contact Us</TabsTrigger>
                <TabsTrigger value="feedback">Feedback</TabsTrigger>
              </TabsList>

              <Card className="mt-6 backdrop-blur-sm transition-all hover:shadow-md dark:bg-card/50">
                <CardContent className="p-6">
                  <TabsContent value="guides" className="mt-0">
                    <HelpGuides searchQuery={searchQuery} />
                  </TabsContent>
                  <TabsContent value="faq" className="mt-0">
                    <HelpFAQ searchQuery={searchQuery} />
                  </TabsContent>
                  <TabsContent value="troubleshooting" className="mt-0">
                    <HelpTroubleshooting searchQuery={searchQuery} />
                  </TabsContent>
                  <TabsContent value="contact" className="mt-0">
                    <HelpContact />
                  </TabsContent>
                  <TabsContent value="feedback" className="mt-0">
                    <HelpFeedback />
                  </TabsContent>
                </CardContent>
              </Card>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  )
}

