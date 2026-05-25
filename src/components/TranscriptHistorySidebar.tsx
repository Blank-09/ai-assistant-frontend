import React from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  useSidebar,
} from "@/components/ui/sidebar";
import {
  Message,
  MessageContent,
  MessageResponse,
} from "@/components/ai-elements/message";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";

export function TranscriptHistorySidebar() {
  const { setOpen, open } = useSidebar();
  
  // Mock data for tracer bullet
  const mockTurns = [
    { role: "user", text: "Hello, what's the weather?" },
    { role: "assistant", text: "The weather is currently sunny and 72°F." },
    { role: "user", text: "Great, thanks!" },
  ];

  return (
    <Sidebar side="right" variant="sidebar" className="border-l border-border/50">
      <SidebarHeader className="flex flex-row items-center justify-between px-4 py-2 border-b">
        <div className="font-semibold">Transcript History</div>
      </SidebarHeader>
      <SidebarContent className="p-4 flex flex-col gap-4">
        {mockTurns.map((turn, i) => (
          <Message from={turn.role as any} key={i}>
            <MessageContent>
              <MessageResponse>{turn.text}</MessageResponse>
            </MessageContent>
          </Message>
        ))}
      </SidebarContent>
    </Sidebar>
  );
}
