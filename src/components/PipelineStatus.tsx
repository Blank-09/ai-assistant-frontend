import React from "react";
import type { StreamState } from "@/hooks/use-audio-stream";

interface PipelineStatusProps {
  state: StreamState;
}

export function PipelineStatus({ state }: PipelineStatusProps) {
  // Define visual mappings based on state
  const getOrbStateClasses = () => {
    switch (state) {
      case "idle":
        return "bg-neutral-800 scale-100 opacity-50";
      case "connecting":
        return "bg-blue-500/50 animate-pulse scale-110";
      case "listening":
        return "bg-green-500 shadow-[0_0_40px_rgba(34,197,94,0.4)] animate-pulse-slow scale-110";
      case "speaking":
        return "bg-blue-500 shadow-[0_0_60px_rgba(59,130,246,0.6)] animate-waveform scale-125";
      case "error":
        return "bg-red-500/50 scale-100";
      default:
        return "bg-neutral-800";
    }
  };

  const getStatusText = () => {
    switch (state) {
      case "idle":
        return "Ready";
      case "connecting":
        return "Connecting...";
      case "listening":
        return "Listening...";
      case "speaking":
        return "Assistant Speaking";
      case "error":
        return "Connection Error";
      default:
        return "";
    }
  };

  return (
    <div className="flex flex-col items-center justify-center gap-8 py-12">
      <div className="relative flex items-center justify-center w-48 h-48">
        {/* Core Orb */}
        <div
          className={`absolute w-32 h-32 rounded-full transition-all duration-700 ease-out flex items-center justify-center overflow-hidden ${getOrbStateClasses()}`}
        >
          {/* Inner glow or elements could go here */}
          <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent mix-blend-overlay"></div>
        </div>

        {/* Decorative outer rings */}
        {(state === "listening" || state === "speaking") && (
          <div className="absolute w-48 h-48 rounded-full border border-current opacity-20 animate-ping-slow text-current"
            style={{ color: state === "listening" ? "#22c55e" : "#3b82f6" }}>
          </div>
        )}
      </div>

      <div className="text-sm font-medium tracking-widest text-neutral-400 uppercase transition-colors duration-300">
        {getStatusText()}
      </div>
    </div>
  );
}
