import React from "react";
import type { StreamState } from "@/hooks/use-audio-stream";

interface TranscriptProps {
  state: StreamState;
}

export function Transcript({ state }: TranscriptProps) {
  if (state === "idle" || state === "error" || state === "connecting") {
    return null;
  }

  return (
    <div className="w-full max-w-md mx-auto mt-4 min-h-[60px] flex items-center justify-center">
      <div className="flex gap-2 items-center text-neutral-400 transition-all duration-500 ease-in-out">
        {state === "listening" && (
          <>
            <span className="animate-bounce delay-75">●</span>
            <span className="animate-bounce delay-150">●</span>
            <span className="animate-bounce delay-300">●</span>
          </>
        )}
        {state === "speaking" && (
          <span className="text-neutral-300 italic animate-pulse">
            Answering...
          </span>
        )}
      </div>
    </div>
  );
}
