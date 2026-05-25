import { useState } from "react";
import { Mic, MicOff, Loader2, MessageSquare, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAudioStream } from "@/hooks/use-audio-stream";
import { PipelineStatus } from "@/components/PipelineStatus";
import { LiveCaption } from "@/components/LiveCaption";
import { TranscriptHistorySidebar } from "@/components/TranscriptHistorySidebar";
import { SettingsDialog } from "@/components/SettingsDialog";
import { SidebarProvider, useSidebar } from "@/components/ui/sidebar";

export function App() {
  return (
    <SidebarProvider defaultOpen={false}>
      <AppContent />
      <TranscriptHistorySidebar />
    </SidebarProvider>
  );
}

function AppContent() {
  const { state, startSession, stopSession } = useAudioStream("http://127.0.0.1:7860/webrtc/offer");
  const [errorDismissed, setErrorDismissed] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const { toggleSidebar } = useSidebar();

  const handleToggle = () => {
    if (state === "idle" || state === "error") {
      startSession();
      setErrorDismissed(false);
    } else {
      stopSession();
    }
  };

  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen w-full bg-background text-foreground transition-colors duration-300">
      
      {/* Floating Buttons */}
      <div className="absolute top-4 right-4 flex items-center gap-2">
        <Button variant="ghost" size="icon" onClick={() => setSettingsOpen(true)}>
          <Settings className="w-5 h-5" />
          <span className="sr-only">Settings</span>
        </Button>
        <Button variant="ghost" size="icon" onClick={toggleSidebar}>
          <MessageSquare className="w-5 h-5" />
          <span className="sr-only">Toggle Transcript History</span>
        </Button>
      </div>

      <main className="w-full max-w-md flex flex-col items-center gap-6 p-6">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-2xl font-semibold tracking-tight">Voice Assistant</h1>
          <p className="text-sm text-muted-foreground mt-1">Powered by FastRTC & Local AI</p>
        </div>

        {/* Visual Pipeline / Orb */}
        <PipelineStatus state={state} />

        {/* Live Caption */}
        <LiveCaption state={state} />

        {/* Controls */}
        <div className="mt-8 flex flex-col items-center gap-4">
          <Button 
            size="lg" 
            variant={state === "idle" || state === "error" ? "default" : "destructive"}
            className="rounded-full w-16 h-16 p-0 flex items-center justify-center shadow-lg transition-transform hover:scale-105 active:scale-95"
            onClick={handleToggle}
            disabled={state === "connecting"}
          >
            {state === "connecting" ? (
              <Loader2 className="w-6 h-6 animate-spin" />
            ) : state === "idle" || state === "error" ? (
              <Mic className="w-6 h-6" />
            ) : (
              <MicOff className="w-6 h-6" />
            )}
          </Button>

          <p className="text-xs text-muted-foreground font-mono">
             {state === "idle" ? "Tap to Start" : "Tap to Stop"}
          </p>
        </div>

        {/* Error message */}
        {state === "error" && !errorDismissed && (
          <div className="mt-4 p-4 text-sm text-red-500 bg-red-500/10 rounded-lg flex items-center justify-between w-full">
            <span>Failed to connect to backend. Make sure it's running.</span>
            <button onClick={() => setErrorDismissed(true)} className="ml-4 font-bold p-1">✕</button>
          </div>
        )}
      </main>

      <SettingsDialog open={settingsOpen} onOpenChange={setSettingsOpen} />
    </div>
  );
}

export default App;
