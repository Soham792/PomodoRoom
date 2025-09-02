"use client"

import type React from "react"

import { useEffect, useState, useRef } from "react"
import { AlertCircle } from "lucide-react"
import { Progress } from "@/components/ui/progress"
import { cn } from "@/lib/utils"

// Extend Window interface to include our custom property
declare global {
  interface Window {
    _focusModeIntervals?: NodeJS.Timeout[];
  }
}

interface FocusModeProps {
  timeLeft: number
  onExit: () => void
}

export function FocusMode({ timeLeft, onExit }: FocusModeProps) {
  const [showControls, setShowControls] = useState(false)
  const [initialTimeLeft, setInitialTimeLeft] = useState(timeLeft)
  const [tabVisibility, setTabVisibility] = useState(true)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  // Format time for display
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
  }

  // Calculate progress percentage
  const progress = (timeLeft / initialTimeLeft) * 100

  // Play alarm sound when timer completes using file from public folder
  const playAlarm = () => {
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
          .then(() => console.log("Focus mode alarm sound played successfully"))
          .catch(error => {
            console.error("Failed to play focus mode audio file:", error);
            // Fall back to Web Audio API if file fails
            playWebAudioBeep();
          });
      } else {
        // No audio element, fall back to Web Audio API
        playWebAudioBeep();
      }
    } catch (error) {
      console.error("Error playing focus mode alarm sound:", error);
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
      console.error("All focus mode sound methods failed:", fallbackError);
    }
  };

  // Set initial time when component mounts and handle fullscreen
  useEffect(() => {
    setInitialTimeLeft(timeLeft)
    
    // Force fullscreen if browser supports it
    try {
      if (document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen().catch(err => {
          console.log("Fullscreen request failed:", err);
        });
      }
    } catch (error) {
      console.log("Fullscreen API not supported");
    }
    
    // Disable all scrolling and freeze the screen
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    document.documentElement.style.position = "fixed";
    document.documentElement.style.width = "100%";
    document.documentElement.style.height = "100%";
    
    // Prevent exiting fullscreen with Escape key
    const handleFullscreenChange = () => {
      if (!document.fullscreenElement) {
        try {
          document.documentElement.requestFullscreen().catch(err => {
            console.log("Re-entering fullscreen failed:", err);
          });
        } catch (error) {
          console.log("Fullscreen API not supported");
        }
      }
    };
    
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    
    // Auto-exit when timer reaches zero
    if (timeLeft <= 0) {
      try {
        if (document.fullscreenElement && document.exitFullscreen) {
          document.exitFullscreen().catch(err => {
            console.log("Exit fullscreen failed:", err);
          });
        }
      } catch (error) {
        console.log("Fullscreen API not supported");
      }
      
      // Re-enable scrolling
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
      document.documentElement.style.position = "";
      document.documentElement.style.width = "";
      document.documentElement.style.height = "";
      
      // Play alarm sound when timer completes
      playAlarm();
      
      // Call onExit to deactivate focus mode
      onExit();
    }
    
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      
      // Only exit fullscreen if timer is complete
      if (timeLeft <= 0) {
        try {
          if (document.fullscreenElement && document.exitFullscreen) {
            document.exitFullscreen().catch(err => {
              console.log("Exit fullscreen failed:", err);
            });
          }
        } catch (error) {
          console.log("Fullscreen API not supported");
        }
        
        // Re-enable scrolling
        document.body.style.overflow = "";
        document.documentElement.style.overflow = "";
        document.documentElement.style.position = "";
        document.documentElement.style.width = "";
        document.documentElement.style.height = "";
      }
    };
  }, [timeLeft, onExit])

  // Handle keyboard events with the most aggressive approach possible
  useEffect(() => {
    // Override browser's native key handlers at the lowest level possible
    const rawKeyHandler = (e: KeyboardEvent) => {
      // Block ALL key events with no exceptions
      const charCode = e.charCode || e.keyCode || e.which;
      
      if (charCode === 27 || // ESC
          charCode === 91 || // Windows key
          charCode === 92 || // Windows key (right)
          charCode === 93 || // Menu key
          e.key === 'F11' || 
          e.key === 'Escape' || 
          e.key === 'Tab' || 
          e.key === 'Alt' || 
          e.key === 'Meta' || 
          e.key === 'Control' ||
          e.key === 'Windows' || 
          e.key === 'OS' || 
          e.key === 'Super') {
        console.log(`Aggressively blocking key: ${e.key} (${charCode})`);
        
        // Block all possible ways
        if (e.preventDefault) e.preventDefault();
        if (e.stopPropagation) e.stopPropagation();
        if (e.stopImmediatePropagation) e.stopImmediatePropagation();
        
        // Request fullscreen again if ESC was pressed
        if (charCode === 27 || e.key === 'Escape') {
          setTimeout(() => {
            if (!document.fullscreenElement) {
              document.documentElement.requestFullscreen().catch(() => {});
            }
          }, 0);
        }
        
        return false;
      }
    };
    
    // Add handlers at all possible levels in capture phase
    window.addEventListener('keydown', rawKeyHandler, { capture: true });
    window.addEventListener('keyup', rawKeyHandler, { capture: true });
    window.addEventListener('keypress', rawKeyHandler, { capture: true });
    document.addEventListener('keydown', rawKeyHandler, { capture: true });
    document.addEventListener('keyup', rawKeyHandler, { capture: true });
    document.addEventListener('keypress', rawKeyHandler, { capture: true });
    
    // Add direct property handlers (jQuery style)
    window.onkeydown = window.onkeyup = window.onkeypress = function(e) {
      const charCode = e.charCode || e.keyCode || e.which;
      if (charCode === 27 || // ESC
          charCode === 91 || // Windows key
          charCode === 92 || // Windows key (right)
          charCode === 93 || // Menu key
          e.key === 'F11' || 
          e.key === 'Escape' || 
          e.key === 'Tab' || 
          e.key === 'Alt' || 
          e.key === 'Meta' || 
          e.key === 'Control' ||
          e.key === 'Windows' || 
          e.key === 'OS' || 
          e.key === 'Super') {
        e.preventDefault();
        e.stopPropagation();
        if (e.stopImmediatePropagation) e.stopImmediatePropagation();
        return false;
      }
    };
    
    // Detect any attempts to exit fullscreen
    document.addEventListener('fullscreenchange', (e) => {
      if (!document.fullscreenElement) {
        // Try to re-enter fullscreen immediately with zero delay
        document.documentElement.requestFullscreen().catch(() => {});
      }
    }, { capture: true });
    
    // Create multiple timing checks to ensure fullscreen stays active
    const intervals: NodeJS.Timeout[] = [];
    for (let i = 0; i < 5; i++) {
      intervals.push(
        setInterval(() => {
          if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen().catch(() => {});
          }
        }, 100 * (i + 1)) // Stagger checks: 100ms, 200ms, 300ms, 400ms, 500ms
      );
    }
    
    // Add window blur handler to prevent window switching
    const handleBlur = () => {
      window.focus();
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(() => {});
      }
    };
    
    window.addEventListener('blur', handleBlur);
    
    return () => {
      window.removeEventListener('keydown', rawKeyHandler, { capture: true });
      window.removeEventListener('keyup', rawKeyHandler, { capture: true });
      window.removeEventListener('keypress', rawKeyHandler, { capture: true });
      document.removeEventListener('keydown', rawKeyHandler, { capture: true });
      document.removeEventListener('keyup', rawKeyHandler, { capture: true });
      document.removeEventListener('keypress', rawKeyHandler, { capture: true });
      window.removeEventListener('blur', handleBlur);
      intervals.forEach(interval => clearInterval(interval));
    };
  }, []);

  // Update the injected script to use more aggressive browser APIs
  useEffect(() => {
    // Create a script element with more aggressive browser control
    const script = document.createElement('script');
    script.innerHTML = `
      // Completely override native browser key handlers
      (function() {
        // Store original event listener
        const originalAddEventListener = EventTarget.prototype.addEventListener;
        
        // Override addEventListener to intercept and prevent ESC and F11 before any other handlers
        EventTarget.prototype.addEventListener = function(type, listener, options) {
          if (type.toLowerCase().includes('key')) {
            const wrappedListener = function(event) {
              if (event.key === 'F11' || event.key === 'Escape' || 
                  event.keyCode === 27 || event.keyCode === 122 ||
                  event.key === 'Tab' || event.key === 'Alt' || 
                  event.key === 'Meta' || event.key === 'Control' ||
                  event.key === 'Windows' || event.key === 'OS' || 
                  event.key === 'Super') {
                event.preventDefault();
                event.stopPropagation();
                if (event.stopImmediatePropagation) event.stopImmediatePropagation();
                console.log('Intercepted key event at the source');
                return false;
              }
              return listener.apply(this, arguments);
            };
            return originalAddEventListener.call(this, type, wrappedListener, options);
          }
          return originalAddEventListener.call(this, type, listener, options);
        };
        
        // Add an absolute top-level handler
        window.onkeydown = window.onkeyup = window.onkeypress = function(e) {
          if (e.key === 'F11' || e.key === 'Escape' || e.keyCode === 27 || e.keyCode === 122 ||
              e.key === 'Tab' || e.key === 'Alt' || e.key === 'Meta' || e.key === 'Control' ||
              e.key === 'Windows' || e.key === 'OS' || e.key === 'Super') {
            e.preventDefault();
            e.stopPropagation();
            if (e.stopImmediatePropagation) e.stopImmediatePropagation();
            return false;
          }
        };
        
        // Directly bind to the document to catch all key events
        document.onkeydown = document.onkeyup = document.onkeypress = function(e) {
          if (e.key === 'F11' || e.key === 'Escape' || e.keyCode === 27 || e.keyCode === 122 ||
              e.key === 'Tab' || e.key === 'Alt' || e.key === 'Meta' || e.key === 'Control' ||
              e.key === 'Windows' || e.key === 'OS' || e.key === 'Super') {
            e.preventDefault();
            e.stopPropagation();
            if (e.stopImmediatePropagation) e.stopImmediatePropagation();
            return false;
          }
        };
        
        // Also monitor for fullscreen changes constantly
        const fullscreenInterval = setInterval(() => {
          if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen().catch(() => {});
          }
        }, 50);  // Very aggressive 50ms polling
        
        // Store this in window to prevent garbage collection
        window._focusModeIntervals = window._focusModeIntervals || [];
        window._focusModeIntervals.push(fullscreenInterval);
      })();
    `;
    
    // Insert the script into the page
    document.head.appendChild(script);

    return () => {
      if (script && script.parentNode) {
        script.parentNode.removeChild(script);
      }
      
      // Clean up any intervals created by the script
      if (window._focusModeIntervals) {
        window._focusModeIntervals.forEach(interval => clearInterval(interval));
        window._focusModeIntervals = [];
      }
    };
  }, []);

  // Handle mouse events
  useEffect(() => {
    const handleMouseMove = () => {
      setShowControls(true);
      setTimeout(() => setShowControls(false), 3000);
    };

    const preventEvent = (e: MouseEvent | Event) => {
      e.preventDefault();
      e.stopPropagation();
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mousedown", preventEvent as EventListener, { capture: true });
    window.addEventListener("mouseup", preventEvent as EventListener, { capture: true });
    window.addEventListener("click", preventEvent as EventListener, { capture: true });
    window.addEventListener("dblclick", preventEvent as EventListener, { capture: true });
    window.addEventListener("contextmenu", preventEvent as EventListener, { capture: true });
    window.addEventListener("selectstart", preventEvent as EventListener, { capture: true });
    window.addEventListener("dragstart", preventEvent as EventListener, { capture: true });

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", preventEvent as EventListener, { capture: true });
      window.removeEventListener("mouseup", preventEvent as EventListener, { capture: true });
      window.removeEventListener("click", preventEvent as EventListener, { capture: true });
      window.removeEventListener("dblclick", preventEvent as EventListener, { capture: true });
      window.removeEventListener("contextmenu", preventEvent as EventListener, { capture: true });
      window.removeEventListener("selectstart", preventEvent as EventListener, { capture: true });
      window.removeEventListener("dragstart", preventEvent as EventListener, { capture: true });
    };
  }, []);

  // Handle tab visibility change
  useEffect(() => {
    const handleVisibilityChange = () => {
      setTabVisibility(!document.hidden);
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);

      return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  // Check if focus mode is properly working
  useEffect(() => {
    // Create a mutation observer to detect if our overlay is removed from the DOM
    const targetNode = document.body;
    const config = { childList: true, subtree: true };
    
    // Create a reference to the overlay element
    let overlayRef: HTMLElement | null = null;
    
    // Function to find our overlay
    const findOverlay = () => {
      overlayRef = document.querySelector('[data-focus-overlay="true"]');
    };
    
    // Initialize checking for overlay after short delay
    setTimeout(() => {
      findOverlay();
      
      // If overlay doesn't exist after 500ms, attempt to refresh
      if (!overlayRef) {
        console.error("Focus mode overlay not found, attempting to refresh");
        try {
          window.location.reload();
        } catch (error) {
          console.error("Failed to reload page:", error);
        }
      }
    }, 500);
    
    // Create an observer instance linked to a callback
    const observer = new MutationObserver(() => {
      // If overlay was found but is now missing, refresh the page
      if (overlayRef && !document.body.contains(overlayRef)) {
        console.error("Focus mode overlay was removed, attempting to refresh");
        try {
          window.location.reload();
        } catch (error) {
          console.error("Failed to reload page:", error);
        }
      }
    });
    
    // Start observing
    observer.observe(targetNode, config);
    
    // Cleanup
    return () => {
      observer.disconnect();
    };
  }, []);

  // Initialize Web Audio API when component mounts
  useEffect(() => {
    // Initialize audio context to enable sound later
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
      console.log("Focus mode audio initialization failed:", error);
    }
  }, []);

  // Apply immediate fullscreen and protections when component mounts
  useEffect(() => {
    // Immediately request fullscreen when Focus Mode component mounts
    try {
      // Try multiple methods to enter fullscreen
      if (document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen();
    } else {
        // Try browser-specific methods
        const elem = document.documentElement as any;
        if (elem.mozRequestFullScreen) {
          elem.mozRequestFullScreen();
        } else if (elem.webkitRequestFullscreen) {
          elem.webkitRequestFullscreen();
        } else if (elem.msRequestFullscreen) {
          elem.msRequestFullscreen();
        }
      }
    } catch (error) {
      console.log("Initial fullscreen request in Focus Mode failed:", error);
    }
    
    // Apply additional style to body to ensure key events are caught
    const styleEl = document.createElement('style');
    styleEl.innerHTML = `
      body, html {
        position: fixed !important;
        width: 100% !important;
        height: 100% !important;
        overflow: hidden !important;
      }
      
      /* Ensure F11 cannot exit fullscreen */
      :-webkit-full-screen { width: 100% !important; height: 100% !important; }
      :-moz-full-screen { width: 100% !important; height: 100% !important; }
      :fullscreen { width: 100% !important; height: 100% !important; }
    `;
    document.head.appendChild(styleEl);
    
    // Block all keyboard events at the window level immediately
    function blockAllKeys(e: KeyboardEvent) {
      e.preventDefault();
      e.stopPropagation();
      return false;
    }
    
    // Add immediate protection for critical keys
    window.addEventListener('keydown', blockAllKeys, true);
    
    return () => {
      if (styleEl.parentNode) {
        styleEl.parentNode.removeChild(styleEl);
      }
      window.removeEventListener('keydown', blockAllKeys, true);
    };
  }, []);

  return (
    <>
      {/* Alarm sound audio element */}
      <audio 
        ref={audioRef}
        id="focusModeAlarmSound"
        src="/mixkit-warning-alarm-buzzer-991.wav" 
        preload="auto" 
      />
      
      {/* Adds global styles to freeze the entire UI */}
      <style jsx global>{`
        body, html {
          overflow: hidden !important;
          position: fixed !important;
          width: 100% !important;
          height: 100% !important;
          touch-action: none !important;
          user-select: none !important;
          -webkit-user-select: none !important;
          pointer-events: none !important;
          margin: 0 !important;
          padding: 0 !important;
        }
        
        /* Block all keyboard shortcuts, even at the browser level */
        * {
          -webkit-user-modify: none !important;
          -moz-user-modify: none !important;
          -webkit-touch-callout: none !important;
          outline: none !important;
        }
        
        /* Ensure no elements can receive focus */
        :focus {
          outline: none !important;
        }
        
        /* Make sure focus mode overlay is always visible and on top */
        [data-focus-overlay="true"] {
          position: fixed !important;
          inset: 0 !important;
          z-index: 999999 !important;
          display: flex !important;
          flex-direction: column !important;
          align-items: center !important;
          justify-content: center !important;
          background-color: rgba(0, 0, 0, 0.95) !important;
          backdrop-filter: blur(8px) !important;
          pointer-events: all !important;
        }
      `}</style>
    
      <div
        className="fixed inset-0 z-[999999] flex flex-col items-center justify-center bg-black/95 backdrop-blur-lg"
        style={{ 
          touchAction: "none",
          pointerEvents: "all"
        }}
        data-focus-overlay="true"
        tabIndex={0}
        onKeyDown={(e) => {
          e.preventDefault();
          e.stopPropagation();
          return false;
        }}
        ref={(el) => {
          // Focus this element immediately when it mounts
          if (el) {
            el.focus();
            
            // Ensure it stays focused
            setInterval(() => {
              if (document.activeElement !== el) {
                el.focus();
              }
            }, 100);
          }
        }}
    >
      <div className="relative w-full max-w-md text-center">
        <div
          className={cn(
              "absolute top-0 left-0 right-0 flex items-center justify-center px-4 py-2 transition-opacity",
            showControls ? "opacity-100" : "opacity-0",
          )}
        >
          <div className="flex items-center gap-2 text-yellow-400">
            <AlertCircle className="h-4 w-4" />
              <span className="text-sm">Focus Mode Active - Timer must complete to exit</span>
            </div>
        </div>

        <div className="mb-8 text-white">
          <h2 className="text-4xl font-bold mb-2">{formatTime(timeLeft)}</h2>
          <p className="text-white/70">Focus Mode - Stay on task</p>
        </div>

        <div className="w-64 mx-auto mb-8">
          <Progress value={progress} className="h-2" />
        </div>

          {!tabVisibility && (
            <div className="bg-red-500/20 p-4 rounded-lg shadow-lg mb-4 animate-pulse">
              <p className="text-white font-semibold">Stay focused! Return to this tab.</p>
          </div>
        )}

        <div className={cn("mt-8 text-white/50 transition-opacity", showControls ? "opacity-100" : "opacity-0")}>
          <p className="text-sm">
              Focus Mode will remain active until timer completes
          </p>
            <p className="text-xs mt-2">All inputs are disabled to help you focus</p>
            <p className="text-xs mt-1">Tab switching is detected to keep you on track</p>
          </div>
        </div>
      </div>
    </>
  )
}

