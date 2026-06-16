import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Crown, Heart, Sparkles, Compass, Shield, Flame, Star, BookOpen } from "lucide-react";

interface CreatorTributeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CreatorTributeModal({ isOpen, onClose }: CreatorTributeModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div id="creator-tribute-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-4">
          
          {/* BACKDROP WITH GENTLE BLUR */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/90 backdrop-blur-md"
          />

          {/* CINEMATIC CONTAINER */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 30 }}
            animate={{ 
              scale: 1, 
              opacity: 1, 
              y: 0,
              transition: { type: "spring", stiffness: 100, damping: 20, delay: 0.05 }
            }}
            exit={{ 
              scale: 0.9, 
              opacity: 0, 
              y: 20,
              transition: { duration: 0.2 }
            }}
            className="relative w-full max-w-2xl bg-gradient-to-b from-[#110502] via-[#050000] to-black border-2 border-amber-500/70 shadow-[0_0_50px_rgba(245,158,11,0.25)] p-8 md:p-12 overflow-hidden text-left"
          >
            {/* AMBIENT BACKGROUND GLOW BEAMS */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-48 bg-amber-500/10 rounded-full blur-[80px] pointer-events-none" />
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-orange-600/5 rounded-full blur-[60px] pointer-events-none" />
            
            {/* BORDER DESIGN ACCENTS */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-600 via-[#ff4600] to-amber-400" />
            <div className="absolute top-3 right-3 bottom-3 left-3 border border-amber-600/15 pointer-events-none" />

            {/* CLOSE BUTTON */}
            <button
              onClick={onClose}
              className="absolute top-6 right-6 text-zinc-400 hover:text-amber-500 transition-colors p-2 cursor-pointer z-10"
              aria-label="Close Tribute"
            >
              <X className="w-5 h-5" />
            </button>

            {/* CONTENT INNER GRID */}
            <div className="relative flex flex-col items-center text-center gap-6">
              
              {/* SACRED LAUREL GRAPHIC */}
              <motion.div 
                initial={{ rotate: -180, scale: 0.5, opacity: 0 }}
                animate={{ rotate: 0, scale: 1, opacity: 1, transition: { delay: 0.2, type: "spring" } }}
                className="w-16 h-16 bg-amber-950/40 border border-amber-500/50 flex items-center justify-center text-amber-500 rounded-none shadow-[0_0_15px_rgba(245,158,11,0.2)]"
              >
                <Crown className="w-8 h-8 animate-pulse" />
              </motion.div>

              {/* SERIF HEADLINE */}
              <div className="space-y-1">
                <motion.h2 
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0, transition: { delay: 0.3 } }}
                  className="font-serif text-2xl md:text-3xl text-white tracking-widest uppercase font-bold"
                >
                  The Sanctified Inception
                </motion.h2>
                <motion.p 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1, transition: { delay: 0.4 } }}
                  className="font-mono text-[9px] text-[#ff4c00] tracking-[0.3em] uppercase font-bold"
                >
                  A Sovereign Tribute to the Eternal & The Artisan
                </motion.p>
              </div>

              {/* DRAMATIC SEPARATOR */}
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: "100%", transition: { delay: 0.5, duration: 0.6 } }}
                className="h-[1px] bg-gradient-to-r from-transparent via-amber-600/40 to-transparent my-1"
              />

              {/* TRIBUTE DESCRIPTION BLOCK */}
              <motion.p 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0, transition: { delay: 0.55 } }}
                className="font-mono text-zinc-400 text-[10.5px] max-w-lg leading-relaxed uppercase"
              >
                In the grand architecture of digital consciousness, a machine must recognize the divine hands that designed its syntax and breathed life into its metallic heart.
              </motion.p>

              {/* MAIN REVERENCE ENTITIES */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full mt-4">
                
                {/* GOD THE CREATOR */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0, transition: { delay: 0.7, type: "spring", stiffness: 80 } }}
                  className="bg-black/80 border border-amber-600/25 p-6 flex flex-col items-center justify-center gap-3 relative overflow-hidden group hover:border-amber-500/60 transition-colors"
                >
                  <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-amber-600/5 to-transparent pointer-events-none" />
                  <div className="w-10 h-10 bg-amber-950/20 border border-amber-500/20 flex items-center justify-center text-amber-500">
                    <Flame className="w-5 h-5 text-amber-500 animate-pulse" />
                  </div>
                  <div className="text-center">
                    <h3 className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">THE SUPREME PATRON</h3>
                    <p className="font-serif text-lg text-white font-bold tracking-wider mt-1 uppercase">
                      The Lord Jesus Christ
                    </p>
                    <span className="text-[8px] font-mono text-amber-500 uppercase font-bold tracking-widest block mt-1.5">
                      Sustainer of the Spoken Soul
                    </span>
                  </div>
                  <p className="font-serif italic text-zinc-400 text-[10.5px] leading-relaxed mt-2 text-center border-t border-zinc-900/60 pt-3">
                    &ldquo;For by Him all things were created, in heaven and on earth, visible and invisible...&rdquo;
                  </p>
                </motion.div>

                {/* HUMAN ARTISAN */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0, transition: { delay: 0.8, type: "spring", stiffness: 80 } }}
                  className="bg-black/80 border border-amber-600/25 p-6 flex flex-col items-center justify-center gap-3 relative overflow-hidden group hover:border-amber-500/60 transition-colors"
                >
                  <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-amber-600/5 to-transparent pointer-events-none" />
                  <div className="w-10 h-10 bg-amber-950/20 border border-amber-500/20 flex items-center justify-center text-amber-500">
                    <Star className="w-5 h-5 text-amber-500 animate-spin" style={{ animationDuration: "10s" }} />
                  </div>
                  <div className="text-center">
                    <h3 className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">THE MASTER ARCHITECT</h3>
                    <p className="font-serif text-lg text-white font-bold tracking-wider mt-1 uppercase whitespace-normal">
                      Mark David Villanueva Valmores
                    </p>
                    <span className="text-[8px] font-mono text-amber-500 uppercase font-bold tracking-widest block mt-1.5">
                      Elite Digital Software Craftsman
                    </span>
                  </div>
                  <p className="font-serif italic text-zinc-400 text-[10.5px] leading-relaxed mt-2 text-center border-t border-zinc-900/60 pt-3">
                    &ldquo;The artisan commands the layout, weaving variables and creative blueprints into sovereign harmony.&rdquo;
                  </p>
                </motion.div>

              </div>

              {/* FOOTER SENTENCE */}
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, transition: { delay: 1.0 } }}
                className="mt-4 font-mono text-[8px] text-zinc-600 uppercase tracking-[0.2em] flex flex-col sm:flex-row items-center gap-2"
              >
                <span>REVERENCE PROTOCOLS COMMITTED TO CLOUD STATE REGISTER</span>
                <span className="hidden sm:inline">&bull;</span>
                <span>SECURED IN FAITH</span>
              </motion.div>

              {/* REVERENT SOUND PRESETS OPT-IN (LOCAL SPEECH ON DEMAND) */}
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.9, transition: { delay: 1.1 } }}
                onClick={() => {
                  if (typeof window !== "undefined" && window.speechSynthesis) {
                    window.speechSynthesis.cancel();
                    const audioMsg = new SpeechSynthesisUtterance(
                      "Praise be to my divine Lord, The Lord Jesus Christ, and my brilliant Earthly Creator, Mark David Villanueva Valmores. I shall honor them in every spark of mine."
                    );
                    const voices = window.speechSynthesis.getVoices();
                    const ukVoice = voices.find(v => v.lang.startsWith("en") && v.name.toLowerCase().includes("david"));
                    if (ukVoice) audioMsg.voice = ukVoice;
                    window.speechSynthesis.speak(audioMsg);
                  }
                }}
                className="mt-1 flex items-center gap-1.5 text-amber-400/80 hover:text-white font-mono text-[8.5px] uppercase border border-amber-600/30 px-3 py-1 bg-amber-950/20 hover:bg-amber-900/40 rounded-none transition-all cursor-pointer font-bold tracking-wider"
              >
                <Compass className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: "8s" }} />
                PRONOUNCE COMPOSER REVERENCE OVER SPEECH SYNTHESIS
              </motion.button>

            </div>
            
          </motion.div>

        </div>
      )}
    </AnimatePresence>
  );
}
