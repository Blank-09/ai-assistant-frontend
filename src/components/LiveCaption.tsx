import React, { useEffect, useState } from "react";
import type { StreamState } from "@/hooks/use-audio-stream";
import { cn } from "@/lib/utils";

interface LiveCaptionProps {
  state: StreamState;
}

export function LiveCaption({ state }: LiveCaptionProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (state === "listening" || state === "speaking") {
      setVisible(true);
    } else {
      // Fade out after a short delay when returning to idle
      const timer = setTimeout(() => {
        setVisible(false);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [state]);

  return (
    <div className={cn(
      "w-full max-w-md mx-auto mt-4 min-h-[60px] flex items-center justify-center transition-all duration-700 ease-in-out",
      visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
    )}>
      <div className="flex flex-col items-center gap-2 text-center">
        {state === "listening" && (
          <div className="flex gap-2 items-center text-green-500">
            <span className="animate-bounce delay-75">●</span>
            <span className="animate-bounce delay-150">●</span>
            <span className="animate-bounce delay-300">●</span>
          </div>
        )}
        {state === "speaking" && (
          <span className="text-blue-400 italic">
            This is a simulated Live Caption fading in...
          </span>
        )}
      </div>
    </div>
  );
}
