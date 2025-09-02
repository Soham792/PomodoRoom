"use client"

import { useState, useEffect, useRef, useEffect as useReactEffect } from "react"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Play, Pause, RotateCcw, Settings, AlertCircle, Volume2, VolumeX } from "lucide-react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { FocusMode } from "@/components/focus-mode"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

export function PomodoroTimer() {
  const [mode, setMode] = useState("pomodoro")
  const [timeLeft, setTimeLeft] = useState(25 * 60)
  const [isRunning, setIsRunning] = useState(false)
  const [settings, setSettings] = useState({
    pomodoro: 25,
    shortBreak: 5,
    longBreak: 15,
  })
  const [progress, setProgress] = useState(100)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)
  const [focusModeEnabled, setFocusModeEnabled] = useState(false)
  const [isFocusModeActive, setIsFocusModeActive] = useState(false)
  const [focusSessionCount, setFocusSessionCount] = useState(0)
  const [soundEnabled, setSoundEnabled] = useState(true)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  // Play alarm sound when timer completes using file from public folder
  const playAlarm = () => {
    if (!soundEnabled) return;
    
    // Try playing the audio file from public folder first
    try {
      if (audioRef.current) {
        // Reset to beginning and set volume
        audioRef.current.currentTime = 0;
        audioRef.current.volume = 1.0;
        
        // Make sure the source is correct
        if (audioRef.current.src.indexOf('mixkit-warning-alarm-buzzer-991.wav') === -1) {
          audioRef.current.src = "/mixkit-warning-alarm-buzzer-991.wav";
          audioRef.current.load();
        }
        
        // Play the audio file
        audioRef.current.play()
          .then(() => console.log("Alarm sound played successfully"))
          .catch(error => {
            console.error("Failed to play audio file:", error);
            // Fall back to Web Audio API if file fails
            playWebAudioBeep();
          });
      } else {
        // No audio element, fall back to Web Audio API
        playWebAudioBeep();
      }
    } catch (error) {
      console.error("Error playing alarm sound:", error);
      // Fall back to Web Audio API
      playWebAudioBeep();
    }
  };
  
  // Fallback beep sound using Web Audio API
  const playWebAudioBeep = () => {
    try {
      const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioContext) {
        const audioCtx = new AudioContext();
        
        // Create oscillator for beep sound
        const oscillator = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();
        
        oscillator.type = 'sine';
        oscillator.frequency.value = 800; // frequency in hertz
        
        // Connect oscillator to gain node and gain node to audio context destination
        oscillator.connect(gainNode);
        gainNode.connect(audioCtx.destination);
        
        // Set volume
        gainNode.gain.value = 0.5;
        
        // Start and stop the oscillator to create a beep
        oscillator.start();
        setTimeout(() => {
          oscillator.stop();
        }, 500);
        
        // Create a second beep after a short delay
        setTimeout(() => {
          const oscillator2 = audioCtx.createOscillator();
          oscillator2.type = 'sine';
          oscillator2.frequency.value = 600; // slightly lower pitch
          oscillator2.connect(gainNode);
          oscillator2.start();
          setTimeout(() => oscillator2.stop(), 500);
        }, 700);
      }
    } catch (fallbackError) {
      console.error("All sound methods failed:", fallbackError);
    }
  };

  // Initialize audio element
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.src = "/mixkit-warning-alarm-buzzer-991.wav";
      audioRef.current.load();
    }
  }, []);

  // Set initial time based on mode
  useEffect(() => {
    let initialTime = 0
    switch (mode) {
      case "pomodoro":
        initialTime = settings.pomodoro * 60
        break
      case "shortBreak":
        initialTime = settings.shortBreak * 60
        break
      case "longBreak":
        initialTime = settings.longBreak * 60
        break
    }
    setTimeLeft(initialTime)
    setIsRunning(false)
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
  }, [mode, settings])

  // Timer logic
  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prevTime) => {
          if (prevTime <= 1) {
            setIsRunning(false)
            clearInterval(intervalRef.current as NodeJS.Timeout)
            intervalRef.current = null
            
            // Play alarm when timer completes
            playAlarm();
            
            // If pomodoro session completed
            if (mode === "pomodoro") {
              setFocusSessionCount(prev => prev + 1);
              // Auto switch to break after pomodoro completes
              setMode(focusSessionCount % 4 === 3 ? "longBreak" : "shortBreak");
            }
            
            return 0
          }
          return prevTime - 1
        })
      }, 1000)
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
        intervalRef.current = null
      }
    }
  }, [isRunning, mode, focusSessionCount])

  // Calculate progress
  useEffect(() => {
    let totalTime = 0
    switch (mode) {
      case "pomodoro":
        totalTime = settings.pomodoro * 60
        break
      case "shortBreak":
        totalTime = settings.shortBreak * 60
        break
      case "longBreak":
        totalTime = settings.longBreak * 60
        break
    }
    setProgress((timeLeft / totalTime) * 100)
  }, [timeLeft, mode, settings])

  // Handle focus mode activation/deactivation
  useReactEffect(() => {
    if (isRunning && focusModeEnabled && mode === "pomodoro") {
      setIsFocusModeActive(true)
    } else {
      setIsFocusModeActive(false)
    }
  }, [isRunning, focusModeEnabled, mode])

  // Warn before leaving the page when Focus Mode is active
  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (isFocusModeActive) {
        e.preventDefault();
        e.returnValue = '';
        return '';
      }
    };
    
    window.addEventListener('beforeunload', handleBeforeUnload);
    
    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, [isFocusModeActive]);

  // Toggle sound on/off
  const toggleSound = () => {
    setSoundEnabled(!soundEnabled);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
  }

  const handleStart = () => {
    setIsRunning(true)
    
    // Initialize Web Audio API to unblock future sound playback
    try {
      const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioContext) {
        // Create a silent audio context to enable audio later
        const audioCtx = new AudioContext();
        const oscillator = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioCtx.destination);
        
        // Set volume to 0 (silent) just to initialize the audio context
        gainNode.gain.value = 0;
        
        // Start and immediately stop to initialize audio context
        oscillator.start();
        oscillator.stop(audioCtx.currentTime + 0.001);
      }
    } catch (error) {
      console.log("Audio initialization on start failed:", error);
    }
    
    // Activate focus mode if enabled and in pomodoro mode
    if (focusModeEnabled && mode === "pomodoro") {
      setTimeout(() => {
        setIsFocusModeActive(true)
      }, 500)
    }
  }

  const handlePause = () => {
    if (isFocusModeActive && mode === "pomodoro") {
      return;
    }
    
    setIsRunning(false);
    setIsFocusModeActive(false);
  }

  const handleReset = () => {
    if (isFocusModeActive && mode === "pomodoro") {
      return;
    }
    
    let resetTime = 0;
    switch (mode) {
      case "pomodoro":
        resetTime = settings.pomodoro * 60;
        break;
      case "shortBreak":
        resetTime = settings.shortBreak * 60;
        break;
      case "longBreak":
        resetTime = settings.longBreak * 60;
        break;
    }
    setTimeLeft(resetTime);
    setIsRunning(false);
    setIsFocusModeActive(false);
  }

  const updateSettings = (key: keyof typeof settings, value: number) => {
    setSettings((prev) => ({
      ...prev,
      [key]: value,
    }))
  }

  return (
    <div className="flex flex-col items-center">
      {/* Alarm sound audio element */}
      <audio 
        ref={audioRef}
        id="alarmSound"
        src="/mixkit-warning-alarm-buzzer-991.wav" 
        preload="auto"
      />
      
      <Tabs value={mode} onValueChange={setMode} className="mb-6 w-full max-w-md">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="pomodoro">Pomodoro</TabsTrigger>
          <TabsTrigger value="shortBreak">Short Break</TabsTrigger>
          <TabsTrigger value="longBreak">Long Break</TabsTrigger>
        </TabsList>
      </Tabs>

      <div className="relative mb-8 flex h-64 w-64 items-center justify-center rounded-full border-4 border-primary/20">
        <svg className="absolute h-full w-full" viewBox="0 0 100 100">
          <circle className="stroke-primary/10" cx="50" cy="50" r="46" fill="none" strokeWidth="8" />
          <circle
            className="stroke-primary transition-all duration-1000 ease-linear"
            cx="50"
            cy="50"
            r="46"
            fill="none"
            strokeWidth="8"
            strokeDasharray="289.02652413026095"
            strokeDashoffset={289.02652413026095 * (1 - progress / 100)}
            strokeLinecap="round"
            transform="rotate(-90 50 50)"
          />
        </svg>
        <div className="z-10 text-5xl font-bold">{formatTime(timeLeft)}</div>
      </div>

      <div className="mb-6 flex gap-4">
        {!isRunning ? (
          <Button onClick={handleStart} size="lg" className="h-12 w-12 rounded-full p-0">
            <Play className="h-6 w-6" />
            <span className="sr-only">Start</span>
          </Button>
        ) : (
          <Button onClick={handlePause} size="lg" className="h-12 w-12 rounded-full p-0">
            <Pause className="h-6 w-6" />
            <span className="sr-only">Pause</span>
          </Button>
        )}
        <Button onClick={handleReset} variant="outline" size="lg" className="h-12 w-12 rounded-full p-0">
          <RotateCcw className="h-5 w-5" />
          <span className="sr-only">Reset</span>
        </Button>
        <Button onClick={toggleSound} variant="outline" size="lg" className="h-12 w-12 rounded-full p-0">
          {soundEnabled ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5" />}
          <span className="sr-only">{soundEnabled ? "Mute" : "Unmute"}</span>
        </Button>
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline" size="lg" className="h-12 w-12 rounded-full p-0">
              <Settings className="h-5 w-5" />
              <span className="sr-only">Settings</span>
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Timer Settings</DialogTitle>
              <DialogDescription>
                Configure your timer duration and focus options.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="pomodoro">Pomodoro (minutes)</Label>
                <div className="flex items-center gap-4">
                  <Slider
                    id="pomodoro"
                    min={1}
                    max={60}
                    step={1}
                    value={[settings.pomodoro]}
                    onValueChange={(value) => updateSettings("pomodoro", value[0])}
                  />
                  <span className="w-8 text-center">{settings.pomodoro}</span>
                </div>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="shortBreak">Short Break (minutes)</Label>
                <div className="flex items-center gap-4">
                  <Slider
                    id="shortBreak"
                    min={1}
                    max={30}
                    step={1}
                    value={[settings.shortBreak]}
                    onValueChange={(value) => updateSettings("shortBreak", value[0])}
                  />
                  <span className="w-8 text-center">{settings.shortBreak}</span>
                </div>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="longBreak">Long Break (minutes)</Label>
                <div className="flex items-center gap-4">
                  <Slider
                    id="longBreak"
                    min={1}
                    max={60}
                    step={1}
                    value={[settings.longBreak]}
                    onValueChange={(value) => updateSettings("longBreak", value[0])}
                  />
                  <span className="w-8 text-center">{settings.longBreak}</span>
                </div>
              </div>
              <div className="border-t pt-4 mt-2">
                <div className="flex items-center space-x-2">
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <div className="flex items-center space-x-2">
                          <Checkbox
                            id="focus-mode"
                            checked={focusModeEnabled}
                            onCheckedChange={(checked) => setFocusModeEnabled(checked as boolean)}
                          />
                          <Label htmlFor="focus-mode" className="text-sm cursor-pointer flex items-center gap-1">
                            Enable Focus Mode <AlertCircle className="h-3 w-3 text-muted-foreground" />
                          </Label>
                        </div>
                      </TooltipTrigger>
                      <TooltipContent className="max-w-xs p-4" side="bottom">
                        <p className="font-semibold mb-2">Strict Focus Mode:</p>
                        <ul className="list-disc pl-4 space-y-1 text-sm">
                          <li>Completely freezes your screen during Pomodoro sessions</li>
                          <li>Blocks all mouse clicks and keyboard inputs</li>
                          <li>Cannot be exited until timer completes</li>
                          <li>Detects tab switching to keep you focused</li>
                        </ul>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </div>
                
                <div className="flex items-center space-x-2 mt-4">
                  <Checkbox
                    id="alarm-sound"
                    checked={soundEnabled}
                    onCheckedChange={(checked) => setSoundEnabled(checked as boolean)}
                  />
                  <Label htmlFor="alarm-sound" className="text-sm cursor-pointer flex items-center gap-1">
                    Play alarm sound when timer completes
                  </Label>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="text-center text-sm text-muted-foreground">
        {mode === "pomodoro"
          ? "Focus on your task"
          : mode === "shortBreak"
            ? "Take a short break"
            : "Take a long break"}
      </div>
      
      {focusModeEnabled && mode === "pomodoro" && (
        <div className="flex items-center mt-4 text-sm text-yellow-600 dark:text-yellow-400">
          <AlertCircle className="h-4 w-4 mr-1" />
          <span>Strict Focus Mode will activate when you start the timer. You won't be able to exit until the timer completes.</span>
        </div>
      )}
      
      {isFocusModeActive && <FocusMode timeLeft={timeLeft} onExit={handlePause} />}
    </div>
  )
}

