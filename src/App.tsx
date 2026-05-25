import { useState } from "react"
import { Mic, MicOff, Loader2, MessageSquare, Settings } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useAudioStream } from "@/hooks/use-audio-stream"
import { PipelineStatus } from "@/components/PipelineStatus"
import { LiveCaption } from "@/components/LiveCaption"
import { TranscriptHistorySidebar } from "@/components/TranscriptHistorySidebar"
import { SettingsDialog } from "@/components/SettingsDialog"
import {
  SidebarProvider,
  useSidebar,
  SidebarInset,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { NavActions } from "@/components/nav-actions"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
} from "@/components/ui/breadcrumb"
import { Separator } from "@/components/ui/separator"

export function App() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className="flex h-14 shrink-0 items-center gap-2">
          <div className="flex flex-1 items-center gap-2 px-3">
            <SidebarTrigger />
            <Separator
              orientation="vertical"
              className="mr-2 data-[orientation=vertical]:h-4"
            />
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbPage className="line-clamp-1">
                    Voice Assistant
                  </BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </header>

        {/* Inner Provider for the right sidebar */}
        <SidebarProvider
          defaultOpen={false}
          style={{ minHeight: "0" }}
          className="flex min-h-0 flex-1"
        >
          <AppContent />
          <TranscriptHistorySidebar />
        </SidebarProvider>
      </SidebarInset>
    </SidebarProvider>
  )
}

function AppContent() {
  const { state, startSession, stopSession } = useAudioStream(
    "http://127.0.0.1:7860/webrtc/offer"
  )
  const [errorDismissed, setErrorDismissed] = useState(false)

  const handleToggle = () => {
    if (state === "idle" || state === "error") {
      startSession()
      setErrorDismissed(false)
    } else {
      stopSession()
    }
  }

  return (
    <div className="relative flex w-full flex-1 flex-col items-center justify-center bg-background text-foreground transition-colors duration-300">
      {/* Floating Buttons */}
      <div className="absolute -top-10 right-4">
        <NavActions />
      </div>

      <main className="flex w-full max-w-md flex-col items-center gap-6 p-6">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-semibold tracking-tight">
            Voice Assistant
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Powered by FastRTC & Local AI
          </p>
        </div>

        {/* Visual Pipeline / Orb */}
        <PipelineStatus state={state} />

        {/* Live Caption */}
        <LiveCaption state={state} />

        {/* Controls */}
        <div className="mt-8 flex flex-col items-center gap-4">
          <Button
            size="lg"
            variant={
              state === "idle" || state === "error" ? "default" : "destructive"
            }
            className="flex h-16 w-16 items-center justify-center rounded-full p-0 shadow-lg transition-transform hover:scale-105 active:scale-95"
            onClick={handleToggle}
            disabled={state === "connecting"}
          >
            {state === "connecting" ? (
              <Loader2 className="h-6 w-6 animate-spin" />
            ) : state === "idle" || state === "error" ? (
              <Mic className="h-6 w-6" />
            ) : (
              <MicOff className="h-6 w-6" />
            )}
          </Button>

          <p className="font-mono text-xs text-muted-foreground">
            {state === "idle" ? "Tap to Start" : "Tap to Stop"}
          </p>
        </div>

        {/* Error message */}
        {state === "error" && !errorDismissed && (
          <div className="mt-4 flex w-full items-center justify-between rounded-lg bg-red-500/10 p-4 text-sm text-red-500">
            <span>Failed to connect to backend. Make sure it's running.</span>
            <button
              onClick={() => setErrorDismissed(true)}
              className="ml-4 p-1 font-bold"
            >
              ✕
            </button>
          </div>
        )}
      </main>
    </div>
  )
}

export default App
