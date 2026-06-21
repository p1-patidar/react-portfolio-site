import React, { useState } from "react";
import { motion } from "motion/react";
import { Sparkles, MapPin, Compass, Play, Pause, ChevronRight } from "lucide-react";

interface HeroProps {
  setIsAuditOpen: (open: boolean) => void;
  isAuditOpen: boolean;
}

export default function Hero({ setIsAuditOpen, isAuditOpen }: HeroProps) {
  const [isSignHovered, setIsSignHovered] = useState(false);
  const [isPlayingAudioscape, setIsPlayingAudioscape] = useState(false);

  // Play a beautiful synthetic audio tick/drone as a tactile sound representation
  const handleAudioscape = () => {
    setIsPlayingAudioscape(!isPlayingAudioscape);
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      if (!isPlayingAudioscape) {
        // Simple ambient tone generator
        const osc = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();
        osc.connect(gainNode);
        gainNode.connect(audioCtx.destination);
        osc.type = "sine";
        osc.frequency.setValueAtTime(220, audioCtx.currentTime); // A3 Warm note
        gainNode.gain.setValueAtTime(0.05, audioCtx.currentTime);
        osc.start();
        gainNode.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 1.2);
        setTimeout(() => {
          try { osc.stop(); } catch {}
        }, 1300);
      }
    } catch (e) {
      console.log("Audio simulation failed or blocked by iframe permissions: ", e);
    }
  };

  return (
    <section className="relative pt-24 pb-16 px-6 max-w-7xl mx-auto flex flex-col items-center text-center">
      {/* Visual background accents */}
      <div className="absolute top-10 left-1/4 w-72 h-72 rounded-full bg-radial from-[#E5E5E0]/30 to-transparent blur-3xl -z-10" />
      <div className="absolute top-20 right-1/4 w-80 h-80 rounded-full bg-radial from-[#E5E5E0]/40 to-transparent blur-3xl -z-10" />

      {/* Audit prompt trigger badge */}
      <motion.button
        id="badge-audit-trigger"
        onClick={() => setIsAuditOpen(!isAuditOpen)}
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.1, type: "spring" }}
        className="group relative flex items-center gap-2 px-3.5 py-1.5 bg-[#E5E5E0]/40 hover:bg-[#E5E5E0]/70 border border-black/10 rounded-full cursor-pointer transition-all duration-300"
      >
        <span className="flex h-1.5 w-1.5 rounded-full bg-[#1A1A1A] animate-pulse" />
        <span className="font-mono text-[9px] uppercase tracking-wider text-[#1A1A1A] font-semibold flex items-center gap-1">
          UI AUDIT MODE ACTIVE <span className="opacity-60 shrink-0">✨ COMPLETED REDESIGN</span>
        </span>
        <ChevronRight className="h-3 w-3 text-[#1A1A1A] transform transition-transform group-hover:translate-x-0.5" />
      </motion.button>

      {/* Main headline */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="mt-8 max-w-4xl"
      >
        <span className="text-[11px] uppercase tracking-[0.3em] text-[#1A1A1A]/50 font-mono mb-4 block">
          Interdisciplinary Designer
        </span>
        <h1 className="font-serif text-5xl sm:text-7xl md:text-8xl font-light italic text-[#1A1A1A] leading-[0.95] tracking-tight -ml-1">
          Alex Rivera
        </h1>
        {/* Handcrafted sub-signature */}
        <motion.p
          onMouseEnter={() => setIsSignHovered(true)}
          onMouseLeave={() => setIsSignHovered(false)}
          className="font-mono text-[10px] uppercase tracking-widest text-[#1A1A1A]/40 mt-3 cursor-pointer relative"
        >
          {isSignHovered ? "s a n k a l p  s i n h a  .  c o m" : "CURATING DIGITAL CLARITY THROUGH CRAFT"}
        </motion.p>
      </motion.div>

      {/* Creative Pitch / Hero statement */}
      <motion.p
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="font-serif text-xl sm:text-2xl md:text-3xl text-[#1A1A1A]/85 max-w-3xl mt-8 leading-relaxed font-light"
      >
        Designing interfaces that feel <strong className="font-normal text-[#1A1A1A] italic">tactile</strong>, organic, and incredibly <span className="border-b border-[#1A1A1A]/30 pb-0.5">responsive to touch</span>.
      </motion.p>

      {/* Interactive Soundscape Indicator */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="mt-8 flex gap-3 flex-wrap justify-center"
      >
        <button
          onClick={handleAudioscape}
          id="soundscape-btn"
          className="flex items-center gap-2 py-2 px-4 bg-[#FCFCF9] border border-black/10 hover:border-black/30 rounded-full text-xs font-sans text-black/70 cursor-pointer transition-all duration-200"
        >
          {isPlayingAudioscape ? (
            <Pause className="h-3 w-3 text-[#1A1A1A] animate-pulse" />
          ) : (
            <Play className="h-3 w-3 text-black/40" />
          )}
          <span className="font-mono text-[11px]">audioscape drone: {isPlayingAudioscape ? "active" : "offline"}</span>
          <span className="h-1.5 w-1.5 rounded-full bg-black/40" />
        </button>

        <a
          href="#works-section"
          className="flex items-center gap-1.5 py-2 px-5 bg-[#1A1A1A] hover:bg-black text-[#FCFCF9] rounded-full text-xs font-sans font-medium transition-colors"
        >
          Navigate to Works
        </a>
      </motion.div>

      {/* Contextual indicators */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 mt-16 max-w-5xl w-full border-t border-black/10 pt-8"
      >
        {[
          { label: "BASED IN", val: "New Delhi, India", icon: MapPin },
          { label: "AVAILABILITY", val: "Open to select roles • Q3", icon: Sparkles },
          { label: "EXPERIENCE", val: "8+ Years Crafting UI", icon: Compass },
          { label: "TACTILE ENGINE", val: "Vite + Spring Damping", icon: Sparkles },
        ].map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div key={idx} className="text-left flex flex-col justify-between">
              <span className="font-mono text-[9px] text-[#1A1A1A]/50 uppercase tracking-wider flex items-center gap-1">
                <Icon className="h-3 w-3" />
                {stat.label}
              </span>
              <span className="font-sans font-semibold text-xs text-[#1A1A1A] mt-1.5">
                {stat.val}
              </span>
            </div>
          );
        })}
      </motion.div>
    </section>
  );
}
