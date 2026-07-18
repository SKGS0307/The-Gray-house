"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";

// Optional café-ambience music toggle. Muted by default (autoplay policy).
// Drop an mp3 at /public/audio/ambience.mp3 to enable real audio.
export default function MusicToggle() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const audio = new Audio("/audio/ambience.mp3");
    audio.loop = true;
    audio.volume = 0.35;
    audio.addEventListener("canplaythrough", () => setReady(true));
    audio.addEventListener("error", () => setReady(false));
    audioRef.current = audio;
    return () => {
      audio.pause();
    };
  }, []);

  function toggle() {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      audio.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    }
  }

  return (
    <div className="fixed bottom-6 left-5 z-[70] md:bottom-8 md:left-8">
      <motion.button
        onClick={toggle}
        aria-label={playing ? "Mute ambience" : "Play café ambience"}
        aria-pressed={playing}
        title={ready ? "Café ambience" : "Ambience track not loaded"}
        className="flex h-11 w-11 items-center justify-center rounded-full glass-dark text-cream transition-colors hover:text-gold"
        whileTap={{ scale: 0.9 }}
      >
        {playing ? <Volume2 size={18} /> : <VolumeX size={18} />}
        {playing && (
          <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-gold/20" />
        )}
      </motion.button>
    </div>
  );
}
