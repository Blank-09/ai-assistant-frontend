import { useState } from "react"
import { Button } from "./ui/button"
import { MessageSquare, Settings } from "lucide-react"
import { SettingsDialog } from "./SettingsDialog"
import { useSidebar } from "./ui/sidebar"

export function NavActions() {
  const [settingsOpen, setSettingsOpen] = useState(false)
  const { toggleSidebar } = useSidebar()

  return (
    <div className="flex items-center gap-2">
      <Button variant="ghost" size="icon" onClick={() => setSettingsOpen(true)}>
        <Settings className="h-5 w-5" />
        <span className="sr-only">Settings</span>
      </Button>
      <Button variant="ghost" size="icon" onClick={() => toggleSidebar()}>
        <MessageSquare className="h-5 w-5" />
        <span className="sr-only">Toggle Transcript History</span>
      </Button>
      <SettingsDialog open={settingsOpen} onOpenChange={setSettingsOpen} />
    </div>
  )
}
