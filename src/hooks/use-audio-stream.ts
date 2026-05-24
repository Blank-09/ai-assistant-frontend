import { useState, useRef, useCallback } from "react";

export type StreamState = "idle" | "connecting" | "listening" | "speaking" | "error";

export function useAudioStream(url: string) {
  const [state, setState] = useState<StreamState>("idle");
  const pcRef = useRef<RTCPeerConnection | null>(null);
  const localStreamRef = useRef<MediaStream | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyzerRef = useRef<AnalyserNode | null>(null);
  const checkAudioInterval = useRef<number | null>(null);

  const monitorRemoteAudio = (stream: MediaStream) => {
    const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
    audioContextRef.current = audioCtx;

    const source = audioCtx.createMediaStreamSource(stream);
    const analyzer = audioCtx.createAnalyser();
    analyzer.fftSize = 256;
    source.connect(analyzer);
    analyzerRef.current = analyzer;

    const dataArray = new Uint8Array(analyzer.frequencyBinCount);
    let speakingTimeout: number | null = null;

    const checkAudioLevel = () => {
      if (!analyzerRef.current) return;

      analyzerRef.current.getByteFrequencyData(dataArray);
      let sum = 0;
      for (let i = 0; i < dataArray.length; i++) {
        sum += dataArray[i];
      }
      const average = sum / dataArray.length;

      // If average volume is above a threshold, we assume the bot is speaking
      if (average > 5) {
        setState("speaking");
        if (speakingTimeout) clearTimeout(speakingTimeout);
        speakingTimeout = setTimeout(() => {
          setState("listening");
        }, 500); // 500ms hangover time
      }

      checkAudioInterval.current = requestAnimationFrame(checkAudioLevel);
    };

    checkAudioLevel();
  };

  const startSession = useCallback(async () => {
    setState("connecting");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      localStreamRef.current = stream;

      const pc = new RTCPeerConnection({
        iceServers: [{ urls: "stun:stun.l.google.com:19302" }]
      });
      pcRef.current = pc;

      // Debugging logs to help track the WebRTC connection status
      pc.onconnectionstatechange = () => console.log("WebRTC Connection State:", pc.connectionState);
      pc.oniceconnectionstatechange = () => console.log("WebRTC ICE Connection State:", pc.iceConnectionState);

      stream.getTracks().forEach((track) => {
        pc.addTrack(track, stream);
      });

      pc.ontrack = (event) => {
        if (event.streams && event.streams[0]) {
          const remoteAudio = new Audio();
          remoteAudio.srcObject = event.streams[0];
          remoteAudio.autoplay = true;
          // Note: Browser might block autoplay unless user has interacted with the document
          remoteAudio.play().catch(console.error);

          monitorRemoteAudio(event.streams[0]);
        }
      };

      // Required by FastRTC — must exist before createOffer()
      pc.createDataChannel("text");

      const webrtc_id = crypto.randomUUID();

      // Send ICE candidates to FastRTC as they arrive (trickle ICE)
      pc.onicecandidate = ({ candidate }) => {
        if (candidate) {
          fetch(url, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              candidate: candidate.toJSON(),
              webrtc_id,
              type: "ice-candidate",
            }),
          }).catch(console.error);
        }
      };

      const offer = await pc.createOffer();
      await pc.setLocalDescription(offer);

      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sdp: offer.sdp,
          type: offer.type,
          webrtc_id,
        }),
      });

      if (!response.ok) {
        throw new Error(`Server error: ${response.status}`);
      }

      const answer = await response.json();

      // FastRTC returns { status: "failed", meta: { error: "..." } } with HTTP 200 on errors
      if (answer.status === "failed") {
        throw new Error(answer.meta?.error ?? "Connection failed");
      }

      await pc.setRemoteDescription(new RTCSessionDescription(answer));

      setState("listening");

    } catch (err) {
      console.error("Audio stream error:", err);
      setState("error");
    }
  }, [url]);

  const stopSession = useCallback(() => {
    if (checkAudioInterval.current) cancelAnimationFrame(checkAudioInterval.current);
    if (audioContextRef.current) {
      audioContextRef.current.close();
      audioContextRef.current = null;
    }
    pcRef.current?.close();
    pcRef.current = null;
    localStreamRef.current?.getTracks().forEach(track => track.stop());
    localStreamRef.current = null;
    setState("idle");
  }, []);

  return { state, startSession, stopSession };
}
