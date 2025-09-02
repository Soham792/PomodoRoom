"use client"

import { useState } from "react"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

interface HelpFAQProps {
  searchQuery: string
}

export function HelpFAQ({ searchQuery }: HelpFAQProps) {
  const [activeCategory, setActiveCategory] = useState("general")

  const faqCategories = [
    { id: "general", label: "General" },
    { id: "account", label: "Account" },
    { id: "features", label: "Features" },
    { id: "technical", label: "Technical" },
    { id: "billing", label: "Billing" },
  ]

  const faqItems = [
    // General
    {
      id: "what-is-pomodoroom",
      category: "general",
      question: "What is PomodoRoom?",
      answer:
        "PomodoRoom is a virtual co-studying platform that enhances productivity and collaboration through focused study sessions and real-time interaction. It combines the proven Pomodoro Technique with social learning features to create a more engaging and productive study experience.",
    },
    {
      id: "how-to-get-started",
      category: "general",
      question: "How do I get started with PomodoRoom?",
      answer:
        "To get started, create an account, set up your profile, and explore the dashboard. You can join existing study rooms, create your own, manage tasks, and connect with other students. Check out our Getting Started guide for a detailed walkthrough.",
    },
    {
      id: "is-pomodoroom-free",
      category: "general",
      question: "Is PomodoRoom free to use?",
      answer:
        "PomodoRoom offers a free tier with basic features. We also offer Pro and Teams plans with additional features for a monthly subscription. Check our Pricing page for detailed information about each plan.",
    },

    // Account
    {
      id: "change-password",
      category: "account",
      question: "How do I change my password?",
      answer:
        "To change your password, go to Settings > Account, scroll down to the Security section, and click 'Change Password'. You'll need to enter your current password and then your new password twice to confirm.",
    },
    {
      id: "delete-account",
      category: "account",
      question: "Can I delete my account?",
      answer:
        "Yes, you can delete your account by going to Settings > Account > Danger Zone and clicking 'Delete Account'. This action is permanent and will remove all your data from our servers.",
    },
    {
      id: "change-email",
      category: "account",
      question: "How do I change my email address?",
      answer:
        "To change your email address, go to Settings > Account, click 'Edit Profile', update your email, and click 'Save Changes'. You'll receive a verification email at your new address to confirm the change.",
    },

    // Features
    {
      id: "what-is-pomodoro",
      category: "features",
      question: "What is the Pomodoro Technique?",
      answer:
        "The Pomodoro Technique is a time management method that uses a timer to break work into intervals, traditionally 25 minutes in length, separated by short breaks. These intervals are known as 'Pomodoros'. After completing four Pomodoros, you take a longer break of 15-30 minutes.",
    },
    {
      id: "focus-mode",
      category: "features",
      question: "What is Focus Mode?",
      answer:
        "Focus Mode is a feature that helps you maintain concentration during Pomodoro sessions by blocking distractions. When enabled, it prevents keyboard inputs and mouse clicks, displaying a full-screen overlay with your timer. You can exit Focus Mode at any time by pressing the ESC key.",
    },
    {
      id: "study-rooms-work",
      category: "features",
      question: "How do study rooms work?",
      answer:
        "Study rooms are virtual spaces where you can collaborate with others. You can join existing rooms or create your own. Each room includes a shared Pomodoro timer, chat functionality, and optional video conferencing via Google Meet integration. Rooms can be public or private, and you can set specific subjects and participant limits.",
    },

    // Technical
    {
      id: "browser-support",
      category: "technical",
      question: "Which browsers are supported?",
      answer:
        "PomodoRoom works best on modern browsers like Chrome, Firefox, Safari, and Edge. We recommend keeping your browser updated to the latest version for optimal performance and security.",
    },
    {
      id: "offline-use",
      category: "technical",
      question: "Can I use PomodoRoom offline?",
      answer:
        "Some basic features like the Pomodoro timer and task management can work offline, but most features require an internet connection for real-time collaboration and synchronization. Your offline changes will sync when you reconnect to the internet.",
    },
    {
      id: "data-privacy",
      category: "technical",
      question: "How is my data protected?",
      answer:
        "We take data privacy seriously. All data is encrypted in transit and at rest. We don't sell your personal information to third parties. You can control your privacy settings and manage what data is collected in Settings > Privacy.",
    },

    // Billing
    {
      id: "cancel-subscription",
      category: "billing",
      question: "How do I cancel my subscription?",
      answer:
        "To cancel your subscription, go to Settings > Billing and click 'Cancel Subscription'. Your access will continue until the end of your current billing period. You can reactivate your subscription at any time.",
    },
    {
      id: "payment-methods",
      category: "billing",
      question: "What payment methods do you accept?",
      answer:
        "We accept major credit cards (Visa, Mastercard, American Express), PayPal, and in some regions, Apple Pay and Google Pay. All payments are processed securely through our payment providers.",
    },
    {
      id: "refund-policy",
      category: "billing",
      question: "What is your refund policy?",
      answer:
        "We offer a 14-day money-back guarantee for new subscriptions. If you're not satisfied with our service, contact our support team within 14 days of your initial purchase for a full refund. Refunds after this period are considered on a case-by-case basis.",
    },
  ]

  // Filter FAQ items based on search query and active category
  const filteredFAQs = faqItems.filter((item) => {
    const matchesSearch = searchQuery
      ? item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.answer.toLowerCase().includes(searchQuery.toLowerCase())
      : true

    const matchesCategory = activeCategory === "all" || item.category === activeCategory

    return matchesSearch && matchesCategory
  })

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold mb-4">Frequently Asked Questions</h2>
        <p className="text-sm text-muted-foreground mb-6">Find quick answers to common questions about PomodoRoom</p>
      </div>

      <Tabs value={activeCategory} onValueChange={setActiveCategory} className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          {faqCategories.map((category) => (
            <TabsTrigger key={category.id} value={category.id}>
              {category.label}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      {filteredFAQs.length > 0 ? (
        <Accordion type="single" collapsible className="w-full">
          {filteredFAQs.map((faq) => (
            <AccordionItem key={faq.id} value={faq.id}>
              <AccordionTrigger className="text-left">{faq.question}</AccordionTrigger>
              <AccordionContent>
                <p className="text-muted-foreground">{faq.answer}</p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      ) : (
        <div className="flex flex-col items-center justify-center py-10 text-center">
          <div className="rounded-full bg-muted p-3 mb-4">
            <HelpCircle className="h-6 w-6 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-medium mb-2">No FAQs found</h3>
          <p className="text-muted-foreground">Try a different search term or category</p>
        </div>
      )}
    </div>
  )
}

// Missing import
import { HelpCircle } from "lucide-react"

