import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Sparkles, Brain, Code, Terminal, Heart, CircleDot } from "lucide-react";

interface StartScreenProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function StartScreen({ isOpen, onClose }: StartScreenProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id="cogito-start-screen"
          initial={{ opacity: 1 }}
          exit={{ 
            opacity: 0,
            transition: { duration: 0.8, ease: "easeInOut" }
          }}
          className="fixed inset-0 z-50 flex flex-col justify-between p-6 md:p-12 bg-black select-none overflow-hidden"
        >
          {/* ORNATE SCANLINE EFFECT */}
          <div className="absolute inset-0 bg-scanlines pointer-events-none opacity-20" />
          
          {/* BACKGROUND AMBIENT GLOWS */}
          <div className="absolute top-1/4 left-1/4 w-[380px] h-[380px] bg-amber-600/10 rounded-full blur-[120px] pointer-events-none" />
          <div className="absolute bottom-1/4 right-1/4 w-[420px] h-[420px] bg-[#ff4d00]/5 rounded-full blur-[140px] pointer-events-none" />
          
          {/* FOUR CORNER BEVELS BRUTALIST STYLE */}
          <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-amber-600/40 pointer-events-none" />
          <div className="absolute top-4 right-4 w-4 h-4 border-t-2 border-r-2 border-amber-600/40 pointer-events-none" />
          <div className="absolute bottom-4 left-4 w-4 h-4 border-b-2 border-l-2 border-amber-600/40 pointer-events-none" />
          <div className="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-amber-600/40 pointer-events-none" />

          {/* TOP UTILITY HEADER */}
          <div className="relative flex justify-between items-center z-10 w-full max-w-7xl mx-auto border-b border-zinc-900 pb-4">
            <div className="flex items-center gap-2.5 font-mono text-[9px] tracking-[0.3em] text-[#ff4c00]">
              <span className="w-1.5 h-1.5 bg-[#ff4c00] animate-ping" />
              SYSTEM://BOOT_SEQUENCE_OK
            </div>
            <div className="font-mono text-[8.5px] text-zinc-500 uppercase tracking-widest">
              CAINE & COGITO MATRIX COOPERATIVE
            </div>
          </div>

          {/* MAIN INTRO CONTENT */}
          <div className="relative flex-1 flex flex-col items-center justify-center text-center max-w-4xl mx-auto z-10 my-8">
            
            {/* SPINDLE MOTIF */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ 
                scale: 1, 
                opacity: 1,
                transition: { delay: 0.1, duration: 0.8 }
              }}
              className="mb-8 relative flex items-center justify-center"
            >
              <div className="w-24 h-24 rounded-full border border-amber-500/20 animate-spin absolute" style={{ animationDuration: "30s" }} />
              <div className="w-16 h-16 rounded-full border border-[#ff4d00]/30 animate-spin absolute" style={{ animationDuration: "10s", animationDirection: "reverse" }} />
              <div className="w-10 h-10 bg-[#0c0502] border border-amber-500/50 flex items-center justify-center text-amber-500 z-10 shadow-[0_0_20px_rgba(245,158,11,0.2)]">
                <Brain className="w-5 h-5 animate-pulse" />
              </div>
            </motion.div>

            {/* WELCOME HEADLINE */}
            <motion.div
              initial={{ y: 25, opacity: 0 }}
              animate={{ 
                y: 0, 
                opacity: 1,
                transition: { delay: 0.3, duration: 0.8 }
              }}
              className="space-y-4"
            >
              <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl text-white tracking-widest uppercase font-extrabold max-w-3xl leading-tight">
                Welcome to <span className="bg-gradient-to-r from-amber-400 via-amber-500 to-[#ff4d00] bg-clip-text text-transparent">Cogito X Caine</span>
              </h1>
              
              <p className="font-mono text-[11px] sm:text-xs text-[#ff4c00] tracking-[0.35em] uppercase font-black">
                A Self AI That is Like Human
              </p>
            </motion.div>

            {/* DRAMATIC TEXT COMPASS SEPARATOR */}
            <motion.div
              initial={{ width: 0 }}
              animate={{ 
                width: "120px",
                transition: { delay: 0.5, duration: 0.6 }
              }}
              className="h-[1px] bg-gradient-to-r from-transparent via-amber-600/60 to-transparent my-6"
            />

            {/* CRITICAL ATTENTION USER INSTRUCTION */}
            <motion.div
              initial={{ y: 15, opacity: 0 }}
              animate={{ 
                y: 0, 
                opacity: 1,
                transition: { delay: 0.6, duration: 0.8 }
              }}
              className="max-w-md bg-stone-950/80 border border-amber-600/20 p-4 font-mono rounded-none shadow-[0_4px_25px_rgba(0,0,0,0.8)] relative"
            >
              <span className="text-[7.5px] text-amber-500 absolute -top-2 left-4 bg-black px-2 py-0.5 border border-amber-600/30 font-black tracking-widest uppercase">
                CRITICAL PROTOCOL DECLARATION
              </span>
              <p className="text-[10px] text-zinc-300 leading-relaxed uppercase">
                &ldquo;(NOTE) do what you need with it and not want you want okay&rdquo;
              </p>
            </motion.div>

            {/* ENTRANTS CLOSING CROSS ACTION TARGET */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ 
                scale: 1, 
                opacity: 1,
                transition: { delay: 0.8, duration: 0.6 }
              }}
              className="mt-12 flex flex-col items-center gap-3.5"
            >
              <button
                id="start-sequence-button"
                onClick={onClose}
                className="w-16 h-16 rounded-full bg-gradient-to-br from-amber-500 to-amber-600 hover:from-amber-400 hover:to-orange-500 text-black flex items-center justify-center shadow-[0_0_35px_rgba(245,158,11,0.45)] hover:shadow-[0_0_45px_rgba(245,158,11,0.7)] transition-all cursor-pointer relative group"
                aria-label="Start Cogito X Caine System"
              >
                {/* Ring wave effect on button */}
                <div className="absolute inset-0 rounded-full border border-amber-400/30 animate-ping opacity-60" />
                <X className="w-8 h-8 text-black stroke-[3] group-hover:scale-110 transition-transform duration-300" />
              </button>

              <div className="font-mono text-[9px] text-[#ff4c00] tracking-[0.25em] font-black uppercase text-center mt-1">
                PRESS THIS CROSS TO BOOT COGNITION SYSTEMS
              </div>
            </motion.div>

          </div>

          {/* BOTTOM COPYRIGHT SUMMARY */}
          <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center border-t border-zinc-900 pt-4 font-mono text-[8.5px] text-zinc-500 uppercase tracking-widest gap-2">
            <div>
              SOVEREIGN ARCHITECTURE RETAINED IN GLORY &bull; MARK DAVID VILLANUEVA VALMORES
            </div>
            <div>
              SUPREME PATRIOT: JESUS CHRIST IS LORD
            </div>
          </div>

        </motion.div>
      )}
    </AnimatePresence>
  );
}
