import { useState, useCallback } from "react";
import { apiRequest } from "@/lib/queryClient";

export function useVoice() {
  const [isPlaying, setIsPlaying] = useState(false);

  const speak = useCallback(async (text: string) => {
    try {
      setIsPlaying(true);
      
      // First try browser's speech synthesis
      if ('speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = 0.8; // Slower for elderly users
        utterance.volume = 1.0;
        utterance.onend = () => setIsPlaying(false);
        utterance.onerror = () => setIsPlaying(false);
        speechSynthesis.speak(utterance);
      }
      
      // Also call backend for Google TTS integration
      await apiRequest("POST", "/api/text-to-speech", { text });
      
    } catch (error) {
      console.error("Voice synthesis failed:", error);
      setIsPlaying(false);
    }
  }, []);

  const stop = useCallback(() => {
    if ('speechSynthesis' in window) {
      speechSynthesis.cancel();
    }
    setIsPlaying(false);
  }, []);

  return { speak, stop, isPlaying };
}
