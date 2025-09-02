"use client"

import { useState, useEffect } from "react"
import { useTheme } from "next-themes"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Slider } from "@/components/ui/slider"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { Button } from "@/components/ui/button"
import { Check, Moon, Sun, Monitor, Palette, Type, Grid3X3 } from "lucide-react"

export function AppearanceSettings() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const [appearanceSettings, setAppearanceSettings] = useState({
    theme: "system",
    colorScheme: "purple",
    fontSize: 16,
    fontFamily: "inter",
    density: "comfortable",
    animations: true,
    borderRadius: 8,
  })

  // Ensure component is mounted to avoid hydration mismatch
  useEffect(() => {
    setMounted(true)
    if (theme) {
      setAppearanceSettings((prev) => ({
        ...prev,
        theme,
      }))
    }
  }, [theme])

  if (!mounted) {
    return null
  }

  const handleThemeChange = (value: string) => {
    setAppearanceSettings((prev) => ({
      ...prev,
      theme: value,
    }))
    setTheme(value)
  }

  const handleSettingChange = (setting: string, value: any) => {
    setAppearanceSettings((prev) => ({
      ...prev,
      [setting]: value,
    }))

    // In a real app, this would save to user preferences
  }

  const colorSchemes = [
    { name: "Purple (Default)", value: "purple" },
    { name: "Blue", value: "blue" },
    { name: "Green", value: "green" },
    { name: "Orange", value: "orange" },
    { name: "Pink", value: "pink" },
  ]

  const fontFamilies = [
    { name: "Inter (Default)", value: "inter" },
    { name: "System UI", value: "system-ui" },
    { name: "Roboto", value: "roboto" },
    { name: "Open Sans", value: "open-sans" },
  ]

  const densityOptions = [
    { name: "Compact", value: "compact", description: "More content, less space" },
    { name: "Comfortable", value: "comfortable", description: "Balanced spacing" },
    { name: "Spacious", value: "spacious", description: "More space, less content" },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold mb-4">Appearance Settings</h2>
        <p className="text-sm text-muted-foreground mb-6">Customize how PomodoRoom looks and feels</p>
      </div>

      <Tabs defaultValue="theme" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="theme">Theme</TabsTrigger>
          <TabsTrigger value="text">Text</TabsTrigger>
          <TabsTrigger value="layout">Layout</TabsTrigger>
        </TabsList>

        <TabsContent value="theme" className="space-y-6 pt-6">
          <div className="space-y-4">
            <h3 className="text-lg font-medium flex items-center gap-2">
              <Palette className="h-5 w-5 text-primary" />
              Theme
            </h3>

            <div className="grid grid-cols-3 gap-4">
              <div
                className={`flex flex-col items-center gap-2 rounded-lg border p-4 cursor-pointer hover:border-primary transition-colors ${appearanceSettings.theme === "light" ? "border-primary bg-primary/5" : ""}`}
                onClick={() => handleThemeChange("light")}
              >
                <div className="rounded-full bg-primary/10 p-2 text-primary">
                  <Sun className="h-5 w-5" />
                </div>
                <span className="text-sm font-medium">Light</span>
                {appearanceSettings.theme === "light" && (
                  <Check className="h-4 w-4 text-primary absolute top-2 right-2" />
                )}
              </div>

              <div
                className={`flex flex-col items-center gap-2 rounded-lg border p-4 cursor-pointer hover:border-primary transition-colors ${appearanceSettings.theme === "dark" ? "border-primary bg-primary/5" : ""}`}
                onClick={() => handleThemeChange("dark")}
              >
                <div className="rounded-full bg-primary/10 p-2 text-primary">
                  <Moon className="h-5 w-5" />
                </div>
                <span className="text-sm font-medium">Dark</span>
                {appearanceSettings.theme === "dark" && (
                  <Check className="h-4 w-4 text-primary absolute top-2 right-2" />
                )}
              </div>

              <div
                className={`flex flex-col items-center gap-2 rounded-lg border p-4 cursor-pointer hover:border-primary transition-colors ${appearanceSettings.theme === "system" ? "border-primary bg-primary/5" : ""}`}
                onClick={() => handleThemeChange("system")}
              >
                <div className="rounded-full bg-primary/10 p-2 text-primary">
                  <Monitor className="h-5 w-5" />
                </div>
                <span className="text-sm font-medium">System</span>
                {appearanceSettings.theme === "system" && (
                  <Check className="h-4 w-4 text-primary absolute top-2 right-2" />
                )}
              </div>
            </div>
          </div>

          <Separator />

          <div className="space-y-4">
            <h3 className="text-lg font-medium">Color Scheme</h3>

            <RadioGroup
              value={appearanceSettings.colorScheme}
              onValueChange={(value) => handleSettingChange("colorScheme", value)}
              className="grid grid-cols-1 gap-2"
            >
              {colorSchemes.map((scheme) => (
                <div key={scheme.value} className="flex items-center space-x-2 rounded-md border p-3">
                  <RadioGroupItem value={scheme.value} id={scheme.value} />
                  <Label htmlFor={scheme.value} className="flex-1">
                    {scheme.name}
                  </Label>
                  <div
                    className={`h-5 w-5 rounded-full bg-${scheme.value === "purple" ? "primary" : scheme.value}-500`}
                  ></div>
                </div>
              ))}
            </RadioGroup>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-medium">Animations</h3>
              <Button
                variant={appearanceSettings.animations ? "default" : "outline"}
                size="sm"
                onClick={() => handleSettingChange("animations", !appearanceSettings.animations)}
              >
                {appearanceSettings.animations ? "Enabled" : "Disabled"}
              </Button>
            </div>
            <p className="text-sm text-muted-foreground">Enable or disable animations throughout the app</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="border-radius">Border Radius</Label>
            <div className="flex items-center gap-4">
              <Slider
                id="border-radius"
                min={0}
                max={16}
                step={1}
                value={[appearanceSettings.borderRadius]}
                onValueChange={(value) => handleSettingChange("borderRadius", value[0])}
                className="flex-1"
              />
              <span className="w-12 text-center">{appearanceSettings.borderRadius}px</span>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="text" className="space-y-6 pt-6">
          <div className="space-y-4">
            <h3 className="text-lg font-medium flex items-center gap-2">
              <Type className="h-5 w-5 text-primary" />
              Text Settings
            </h3>

            <div className="space-y-2">
              <Label htmlFor="font-size">Font Size</Label>
              <div className="flex items-center gap-4">
                <Slider
                  id="font-size"
                  min={12}
                  max={20}
                  step={1}
                  value={[appearanceSettings.fontSize]}
                  onValueChange={(value) => handleSettingChange("fontSize", value[0])}
                  className="flex-1"
                />
                <span className="w-12 text-center">{appearanceSettings.fontSize}px</span>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="font-family">Font Family</Label>
              <RadioGroup
                value={appearanceSettings.fontFamily}
                onValueChange={(value) => handleSettingChange("fontFamily", value)}
                className="grid grid-cols-1 gap-2"
              >
                {fontFamilies.map((font) => (
                  <div key={font.value} className="flex items-center space-x-2 rounded-md border p-3">
                    <RadioGroupItem value={font.value} id={font.value} />
                    <Label htmlFor={font.value} className="flex-1">
                      {font.name}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </div>
          </div>

          <div className="rounded-lg border p-4 mt-4">
            <h4 className="font-medium mb-2">Preview</h4>
            <div
              className="p-4 rounded-md bg-card"
              style={{
                fontSize: `${appearanceSettings.fontSize}px`,
                fontFamily:
                  appearanceSettings.fontFamily === "inter"
                    ? "Inter, sans-serif"
                    : appearanceSettings.fontFamily === "system-ui"
                      ? "system-ui, sans-serif"
                      : appearanceSettings.fontFamily === "roboto"
                        ? "Roboto, sans-serif"
                        : appearanceSettings.fontFamily === "open-sans"
                          ? "Open Sans, sans-serif"
                          : "inherit",
              }}
            >
              <h5 className="font-bold mb-2">Sample Heading</h5>
              <p>This is how your text will appear throughout the application.</p>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="layout" className="space-y-6 pt-6">
          <div className="space-y-4">
            <h3 className="text-lg font-medium flex items-center gap-2">
              <Grid3X3 className="h-5 w-5 text-primary" />
              Layout Density
            </h3>

            <RadioGroup
              value={appearanceSettings.density}
              onValueChange={(value) => handleSettingChange("density", value)}
              className="grid grid-cols-1 gap-2"
            >
              {densityOptions.map((option) => (
                <div key={option.value} className="flex items-center space-x-2 rounded-md border p-3">
                  <RadioGroupItem value={option.value} id={option.value} />
                  <div>
                    <Label htmlFor={option.value} className="flex-1">
                      {option.name}
                    </Label>
                    <p className="text-xs text-muted-foreground">{option.description}</p>
                  </div>
                </div>
              ))}
            </RadioGroup>
          </div>

          <div className="rounded-lg border p-4 mt-4">
            <h4 className="font-medium mb-2">Layout Preview</h4>
            <div className="grid grid-cols-2 gap-2">
              <div
                className={`rounded-md border bg-card p-${
                  appearanceSettings.density === "compact"
                    ? "2"
                    : appearanceSettings.density === "comfortable"
                      ? "4"
                      : "6"
                }`}
              >
                <div className="h-4 w-3/4 rounded-md bg-muted mb-2"></div>
                <div className="h-3 w-full rounded-md bg-muted mb-1"></div>
                <div className="h-3 w-2/3 rounded-md bg-muted"></div>
              </div>
              <div
                className={`rounded-md border bg-card p-${
                  appearanceSettings.density === "compact"
                    ? "2"
                    : appearanceSettings.density === "comfortable"
                      ? "4"
                      : "6"
                }`}
              >
                <div className="h-4 w-3/4 rounded-md bg-muted mb-2"></div>
                <div className="h-3 w-full rounded-md bg-muted mb-1"></div>
                <div className="h-3 w-2/3 rounded-md bg-muted"></div>
              </div>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}

