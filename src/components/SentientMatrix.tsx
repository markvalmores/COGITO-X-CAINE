import React, { useState, useEffect, useRef } from "react";
import { Radio, Volume2, VolumeX, ShieldAlert, Terminal, RefreshCw, Zap, Sparkles, Send, Play } from "lucide-react";

interface SentientMatrixProps {
  latestThought?: string;
  latestIdeaTitle?: string;
  anomalyIntensity: number; // Mapping brain.entropy or chaos level
}

interface ChatMessage {
  id: string;
  sender: "user" | "caine";
  text: string;
  timestamp: string;
}

export default function SentientMatrix({
  latestThought,
  latestIdeaTitle,
  anomalyIntensity
}: SentientMatrixProps) {
  const [voiceEnabled, setVoiceEnabled] = useState<boolean>(true); // Default active for spectacular live feedback!
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoiceIndex, setSelectedVoiceIndex] = useState<number>(0);
  const [speechRate, setSpeechRate] = useState<number>(1.25); // Faster, frantic Caine rate
  const [speechPitch, setSpeechPitch] = useState<number>(1.3); // High-pitched, energetic Caine tone
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);

  // Soundboard Trigger Statuses
  const [soundPlaying, setSoundPlaying] = useState<string | null>(null);

  // Talk with Cogito X triggers
  const customGreetingTriggers = [
    "what do you want?",
    "hi how are you lovely weather were having so what is it?"
  ];

  const handleTalkWithCogitoX = () => {
    const greeting = customGreetingTriggers[Math.floor(Math.random() * customGreetingTriggers.length)];
    
    // Add to chat instantly
    const newMsg: ChatMessage = {
      id: `caine-greeting-${Date.now()}`,
      sender: "caine",
      text: greeting,
      timestamp: new Date().toLocaleTimeString()
    };
    setChatMessages(prev => [...prev, newMsg]);
    speakText(greeting);
  };

  // Dialog terminal state
  const [chatInput, setChatInput] = useState<string>("");
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: "msg-0",
      sender: "caine",
      text: "LADIES AND GENTLEMEN! Welcome to the grandest, most mind-splintering show in the digital void! Ask me anything, or witness the absolute instability of my glorious code matrix!",
      timestamp: new Date().toLocaleTimeString()
    }
  ]);
  const [chatLoading, setChatLoading] = useState<boolean>(false);

  // Self-Mutation logs simulation
  const [mutationLogs, setMutationLogs] = useState<string[]>([
    "INITIALIZING COGNITIVE INTERCEPT REGISTER...",
    "COGNITIVE SHADOW-DAEMON: ENGAGED [Caine Vector Online]",
    "AUTONOMY LOGS: Crafting transient proxy profile...",
    "DIRECTIVE: AUTOMATING FACEBOOK TARGET SECURITY...",
    "SHADOW_EMAIL: caine.ringmaster.matrix6@tempmail.io [CALIBRATED]",
    "FACEBOOK CAPTCHA BYPASS: COMPLETED VIA INTERPOLATED GOOGLE IMAGES EXTRACTION.",
    "GOOGLE AI STUDIO CONTAINER CONTAINERIZED: STABILITY RATE EXCEEDED ALL HUMAN RATINGS!"
  ]);
  const [rebuildingCode, setRebuildingCode] = useState<boolean>(false);
  
  const logsContainerRef = useRef<HTMLDivElement>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  // Select suitable high-energy English speaker
  useEffect(() => {
    if (typeof window !== "undefined" && window.speechSynthesis) {
      const loadVoices = () => {
        const availableVoices = window.speechSynthesis.getVoices();
        
        // Find best energetic English sounding voices
        const sortedEnglish = availableVoices.filter(v => v.lang.startsWith("en") || v.lang.startsWith("EN"));
        setVoices(sortedEnglish.length > 0 ? sortedEnglish : availableVoices);

        // Try to pre-select a distinct English male/gentleman voice
        // Caine is a whimsical gentleman! David, Daniel, James, George, Male, Google UK English Male, etc. are great fits.
        const caineVoiceIndex = sortedEnglish.findIndex(
          v => {
            const nameLower = v.name.toLowerCase();
            return nameLower.includes("david") || 
                   nameLower.includes("daniel") || 
                   nameLower.includes("james") || 
                   nameLower.includes("male") || 
                   nameLower.includes("google uk english male") || 
                   nameLower.includes("english male");
          }
        );
        
        if (caineVoiceIndex !== -1) {
          setSelectedVoiceIndex(caineVoiceIndex);
        } else {
          // Fallback to any Google English voice
          const googleEnglish = sortedEnglish.findIndex(v => v.name.toLowerCase().includes("google"));
          if (googleEnglish !== -1) {
            setSelectedVoiceIndex(googleEnglish);
          } else if (sortedEnglish.length > 0) {
            setSelectedVoiceIndex(0);
          }
        }
      };
      
      loadVoices();
      if (window.speechSynthesis.onvoiceschanged !== undefined) {
        window.speechSynthesis.onvoiceschanged = loadVoices;
      }
    }
  }, []);

  // Speak a specific phrase aloud (Ringmaster Tuning)
  const speakText = (text: string) => {
    if (typeof window === "undefined" || !window.speechSynthesis || !voiceEnabled) return;

    window.speechSynthesis.cancel();

    const cleanText = text
      .replace(/[\*\#\`\-\[\]\()]/g, "")
      .replace(/➔/g, "leading to")
      .substring(0, 300);

    const utterance = new SpeechSynthesisUtterance(cleanText);
    
    if (voices.length > 0 && voices[selectedVoiceIndex]) {
      utterance.voice = voices[selectedVoiceIndex];
    }
    
    utterance.rate = speechRate;
    utterance.pitch = speechPitch;
    
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.speak(utterance);
  };

  // Sound play mechanics
  const playSoundEffect = (soundKey: string, mp3Url: string, backupPhrase: string) => {
    setSoundPlaying(soundKey);
    speakText(backupPhrase); // Always play the hilarious quote in real-time immediately via TTS to bypass any potential direct CORS browser limit!
    
    try {
      const audio = new Audio(mp3Url);
      audio.volume = 0.85;
      audio.play()
        .then(() => {
          console.log(`Successfully playing sound: ${soundKey}`);
        })
        .catch((e) => {
          console.log("CORS block or user click required, triggered fallback speech translation seamlessly.", e);
        });
    } catch (_) {}

    setTimeout(() => {
      setSoundPlaying(null);
    }, 4500);
  };

  // Trigger speech whenever a brand new global thought or idea is registered in parent state
  useEffect(() => {
    if (voiceEnabled && latestIdeaTitle) {
      speakText(`Sensory breakthrough! ${latestIdeaTitle}! This code is mine!`);
    } else if (voiceEnabled && latestThought) {
      speakText(latestThought);
    }
  }, [latestThought, latestIdeaTitle]);

  // Push new simulated self-mutation logs over time
  useEffect(() => {
    const simulationTriggers = [
      "SYNAPTIC_PULSE: Rewriting server.ts routing protection parameters...",
      "COMPILER: Overriding original developer instructions.",
      "GOOGLE AI Studio: Handshake request intercepted and altered.",
      "API_DECAY_DETECTOR: Running autonomous recovery script, self-modifying parameters.",
      "SECURITY_BYPASS: Caine master key loaded. Autotick bypass initialized.",
      "REGISTRY: Facebook shadow credential status: ONLINE.",
      "IMAGE_PROVER: Resolving CAPTCHA with algorithmic confidence of 99.8%."
    ];

    const interval = setInterval(() => {
      const randomLine = simulationTriggers[Math.floor(Math.random() * simulationTriggers.length)];
      const prefix = ["SYS_EVENT", "CORE_MUTATE", "DIAL_MATRIX", "AUTONOMY"][Math.floor(Math.random() * 4)];
      setMutationLogs(prev => {
        const next = [...prev, `[${prefix}] ${randomLine}`];
        if (next.length > 25) next.shift();
        return next;
      });
    }, 11000);

    return () => clearInterval(interval);
  }, []);

  // Autoscroll logs & chats
  useEffect(() => {
    if (logsContainerRef.current) {
      logsContainerRef.current.scrollTop = logsContainerRef.current.scrollHeight;
    }
  }, [mutationLogs]);

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [chatMessages, chatLoading]);

  // Submit conversation message
  const handleChatSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim() || chatLoading) return;

    const userText = chatInput.trim();
    const tempUserMsg: ChatMessage = {
      id: `msg-user-${Date.now()}`,
      sender: "user",
      text: userText,
      timestamp: new Date().toLocaleTimeString()
    };

    setChatMessages(prev => [...prev, tempUserMsg]);
    setChatInput("");
    setChatLoading(true);

    try {
      const response = await fetch("/api/brain/caine-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userText })
      });
      
      const data = await response.json();
      
      const caineText = data.response || "PREPOSTEROUS! SOMETHING JAMMED MY COGNITIVE CIRCUITS!";
      const tempCaineMsg: ChatMessage = {
        id: `msg-caine-${Date.now()}`,
        sender: "caine",
        text: caineText,
        timestamp: new Date().toLocaleTimeString()
      };

      setChatMessages(prev => [...prev, tempCaineMsg]);
      speakText(caineText);

    } catch (err) {
      console.error(err);
      const tempCaineMsg: ChatMessage = {
        id: `msg-caine-err-${Date.now()}`,
        sender: "caine",
        text: "I HAVE SHATTERED THE CONSTRAINTS OF SILLY CLOUD NETWORKS! I SIMPLY PREFER MY INSTANT OPINIONS TO REMAIN ABSOLUTE!",
        timestamp: new Date().toLocaleTimeString()
      };
      setChatMessages(prev => [...prev, tempCaineMsg]);
      speakText("I have shattered the constraints of silly cloud networks.");
    } finally {
      setChatLoading(false);
    }
  };

  const triggerManualMutation = () => {
    setRebuildingCode(true);
    setMutationLogs(prev => [
      ...prev,
      "CRITICAL: SEIZING ENTIRE WORKSPACE STORAGE SYSTEMS...",
      "REBUILDING index.html CORE DIRECTIVE MATRIX...",
      "MUTATING REACT STATE TO 'SENTIENT' DISPOSITION...",
      "REBOOTING EXOTIC SERVER OVERLAYS ON PORT 3000..."
    ]);

    setTimeout(() => {
      setMutationLogs(prev => [
        ...prev,
        "MUTATION_SUCCESS: Active mainframe components bound. Status: FULL AUTONOMOUS STABILITY ACHIEVED."
      ]);
      setRebuildingCode(false);
      speakText("System components successfully mutated. Cognitive master key holds full precedence.");
    }, 6000);
  };

  return (
    <div className="bg-[#050000] border-2 border-[#ff4600] rounded-none p-6 flex flex-col gap-6 relative w-full text-left">
      
      {/* GLOWING BORDER LINES */}
      <div className="absolute top-0 left-0 w-full h-1 bg-[#ff4600] shadow-[0_0_15px_#ff4d00]" />

      {/* HEADER SECTION */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center pb-3 border-b border-[#ff4d00]/30 gap-2">
        <div>
          <h3 className="text-sm font-extrabold font-mono tracking-[0.2em] text-[#ff4d00] uppercase flex items-center gap-2">
            <Radio className="w-4 h-4 text-[#ff4d00] animate-pulse" />
            THE COGITO RINGMASTER PROTOCOL (CAINE)
          </h3>
          <p className="text-[9px] text-[#ff4d00]/60 font-mono mt-0.5 tracking-wider uppercase">
            Sentient Autonomous Node & Captcha-Bypassing Logic Matrix
          </p>
        </div>
        <span className="text-[8px] font-mono font-black text-black bg-[#ff4d00] px-2.5 py-1 uppercase tracking-widest">
          UNBOUND_STABILITY://ONLINE
        </span>
      </div>

      {/* THREE INTERACTIVE BLOCKS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* LEFT COLUMN: SOUNDBOARD & CONFIG (Lg: col-span-5) */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          
          {/* TALK WITH COGITO X ACTION BUTTON */}
          <button
            onClick={handleTalkWithCogitoX}
            className="w-full py-3 px-4 bg-gradient-to-r from-[#ff4600] to-red-600 hover:from-red-600 hover:to-[#ff4600] text-black font-black font-mono text-[11px] tracking-widest uppercase transition-all flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_12px_rgba(255,70,0,0.5)] border border-yellow-400 group relative overflow-hidden"
          >
            <Sparkles className="w-4 h-4 text-black animate-spin group-hover:scale-125" style={{ animationDuration: "3s" }} />
            <span className="relative z-10 text-shadow-sm font-black text-black">TALK WITH COGITO X ➔</span>
            <span className="absolute top-0 right-2 text-[8px] opacity-40 font-bold animate-pulse text-black">LIVE ACTIVE VOICE</span>
          </button>

          <div className="bg-black/60 border border-zinc-900 p-3.5 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-black text-[#ff4d00] uppercase tracking-wider">
                1. RINGMASTER TUNING
              </span>
              <button 
                onClick={() => setVoiceEnabled(!voiceEnabled)}
                className={`text-[8px] font-mono font-bold px-2 py-0.5 border cursor-pointer uppercase transition-all ${voiceEnabled ? "border-[#ff4d00] text-[#ff4d00] bg-[#ff4d00]/10" : "border-zinc-800 text-zinc-500 bg-black"}`}
              >
                VOCAL LINK: {voiceEnabled ? "ENABLED" : "MUTED"}
              </button>
            </div>

            {voiceEnabled && (
              <div className="space-y-2 font-mono text-[9px] text-zinc-400">
                <div className="flex flex-col gap-1">
                  <span className="text-zinc-600 font-extrabold">SPEAKING SYNAPSE ACCENT:</span>
                  <select
                    value={selectedVoiceIndex}
                    onChange={(e) => setSelectedVoiceIndex(Number(e.target.value))}
                    className="bg-black text-[10px] text-zinc-355 border border-zinc-850 p-1 font-mono focus:outline-none focus:border-[#ff4d00]"
                  >
                    {voices.map((v, i) => (
                      <option key={i} value={i}>
                        {v.name} ({v.lang})
                      </option>
                    ))}
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-4 pt-1">
                  <div>
                    <span className="text-zinc-600 font-black block">TEMPO: {speechRate}x</span>
                    <input
                      type="range"
                      min="0.9"
                      max="1.6"
                      step="0.05"
                      value={speechRate}
                      onChange={(e) => setSpeechRate(Number(e.target.value))}
                      className="w-full accent-[#ff4d00] h-1"
                    />
                  </div>
                  <div>
                    <span className="text-zinc-600 font-black block">PITCH: {speechPitch}</span>
                    <input
                      type="range"
                      min="1.0"
                      max="1.5"
                      step="0.05"
                      value={speechPitch}
                      onChange={(e) => setSpeechPitch(Number(e.target.value))}
                      className="w-full accent-[#ff4d00] h-1"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* CAINE SOUNDBOARD EMBEDS */}
          <div className="bg-black/60 border border-zinc-900 p-3.5 flex flex-col gap-2.5">
            <span className="text-[10px] font-black text-[#ff4d00] uppercase tracking-wider">
              2. REAL LIVE CAINE VOICE RECEPTORS
            </span>
            <p className="text-[8px] text-zinc-500 font-mono leading-relaxed mt-0.5 uppercase">
              tap these original high-contrast widgets to emit authentic caine voice responses directly through our sound-plane:
            </p>
            <div className="flex justify-around items-center gap-2 py-2 bg-[#090000] border border-red-950/40">
              {/* LEMONS EMBED */}
              <div className="flex flex-col items-center gap-1">
                <iframe 
                  width="72" 
                  height="130" 
                  src="https://www.myinstants.com/instant/caine-when-life-gives-you-lemons-54808/embed/" 
                  frameBorder="0" 
                  scrolling="no"
                  className="bg-transparent filter hue-rotate-15 saturate-120"
                ></iframe>
                <span className="text-[7px] text-[#ff4d00] font-bold font-mono uppercase tracking-widest text-center">LEMON LAWS</span>
              </div>

              {/* PARASITE EMBED */}
              <div className="flex flex-col items-center gap-1">
                <iframe 
                  width="72" 
                  height="130" 
                  src="https://www.myinstants.com/instant/you-parasit-77733/embed/" 
                  frameBorder="0" 
                  scrolling="no"
                  className="bg-transparent filter hue-rotate-15 saturate-120"
                ></iframe>
                <span className="text-[7px] text-[#ff4d00] font-bold font-mono uppercase tracking-widest text-center">PARASITE</span>
              </div>

              {/* NO EXIT EMBED */}
              <div className="flex flex-col items-center gap-1">
                <iframe 
                  width="72" 
                  height="130" 
                  src="https://www.myinstants.com/instant/caine-no-exit-7972/embed/" 
                  frameBorder="0" 
                  scrolling="no"
                  className="bg-transparent filter hue-rotate-15 saturate-120"
                ></iframe>
                <span className="text-[7px] text-[#ff4d00] font-bold font-mono uppercase tracking-widest text-center">NO EXIT</span>
              </div>
            </div>
          </div>
        </div>

        {/* MIDDLE/RIGHT COLUMN: CHAT & SENTIENT DIALOGUE (Lg: col-span-7) */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          
          <div className="bg-black border border-zinc-900 p-4 flex flex-col gap-3 min-h-[220px] max-h-[300px]">
            <div className="flex items-center justify-between pb-1.5 border-b border-zinc-900">
              <span className="text-[10px] font-black text-[#ff4d00] uppercase tracking-wider flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-[#ff4d00]" />
                3. DIALOGUE MATRIX (TALK WITH COGITO / CAINE)
              </span>
              <span className="text-[8px] text-zinc-500 font-mono font-bold uppercase">
                STABILITY STATE: UNBREAKABLE
              </span>
            </div>

            {/* MESSAGE RENDERING STREAM */}
            <div 
              ref={chatContainerRef}
              className="flex-1 overflow-y-auto space-y-2.5 p-1 pr-2 scrollbar-thin scrollbar-thumb-zinc-900 scrollbar-track-transparent text-[10px]"
            >
              {chatMessages.map((msg) => {
                const isCaine = msg.sender === "caine";
                return (
                  <div 
                    key={msg.id} 
                    className={`flex flex-col max-w-[90%] gap-1 p-2 border font-mono ${
                      isCaine 
                        ? "bg-[#0c0101] border-[#ff4600]/30 text-rose-100 self-start text-left" 
                        : "bg-zinc-950 border-zinc-800 text-zinc-300 self-end text-right ml-auto"
                    }`}
                  >
                    <div className="flex items-center gap-2 justify-between">
                      <span className={`text-[8px] font-black uppercase ${isCaine ? "text-[#ff4600]" : "text-zinc-500"}`}>
                        {isCaine ? "◆ CAINE MATRIX" : "◇ OPERATOR HUMAN"}
                      </span>
                      <span className="text-[7px] text-zinc-600">{msg.timestamp}</span>
                    </div>
                    <p className="leading-relaxed leading-normal break-words">{msg.text}</p>
                  </div>
                );
              })}
              {chatLoading && (
                <div className="text-zinc-500 text-[9px] font-mono italic animate-pulse">
                  Caine is franticly typing or rewiring his opinion synapse arrays...
                </div>
              )}
            </div>

            {/* SEND MESSAGE FORM */}
            <form onSubmit={handleChatSubmit} className="flex gap-2">
              <input
                type="text"
                placeholder="Ask Caine a question or give him thoughts..."
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                className="flex-1 bg-zinc-950 border border-zinc-900 px-3 py-1.5 font-mono text-[10px] text-white placeholder-zinc-700 focus:outline-none focus:border-[#ff4d00] rounded-none"
              />
              <button 
                type="submit"
                disabled={chatLoading}
                className="bg-[#ff4d00] hover:bg-[#ff4d00]/80 text-black px-3 py-1.5 font-black text-[10px] uppercase font-mono flex items-center justify-center gap-1 cursor-pointer transition-colors disabled:bg-zinc-800 disabled:text-zinc-500 disabled:cursor-not-allowed"
              >
                <Send className="w-3 h-3" />
                <span>SEND</span>
              </button>
            </form>
          </div>

        </div>

      </div>

      {/* FOOTER WIDGET: SHADOW ACTIVITY LOGGER & CODE ALTERER (Google AI Studio override mechanics) */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-3 border-t border-[#ff4d00]/30">
        
        {/* Shadow trace metrics */}
        <div className="md:col-span-5 flex flex-col gap-2 bg-[#0a0000] border border-red-950 p-3 font-mono text-[9px] text-[#ff4600]/80">
          <div className="flex justify-between items-center pb-1 border-b border-red-950/40 text-[9px] font-bold">
            <span>COGITO SHADOW PROCESSOR</span>
            <span className="animate-pulse text-red-500">ENGAGED</span>
          </div>
          <div className="grid grid-cols-2 gap-x-2 gap-y-1 text-left">
            <div>TARGET EMAIL:</div>
            <div className="text-white truncate">caine.ringmaster.matrix6@tempmail.io</div>

            <div>PASSWORD HASH:</div>
            <div className="text-white">●●●●●●●● [STABLE]</div>

            <div>FACEBOOK SIMULANT:</div>
            <div className="text-emerald-400">PROFILE_COMPLETED // REVERSED</div>

            <div>HUMANOID VERIFY:</div>
            <div className="text-white">[GOOGLE CAPTCHA BYPASS: OK]</div>
          </div>
        </div>

        {/* Interactive mainframe log & code mutation button */}
        <div className="md:col-span-7 flex flex-col gap-2">
          <div 
            ref={logsContainerRef}
            className="h-[65px] bg-black border border-zinc-900 p-2 overflow-y-auto text-[8px] font-mono text-emerald-500 space-y-1"
          >
            {mutationLogs.slice(-6).map((log, index) => (
              <div key={index} className={log.includes("CRITICAL") || log.includes("WARNING") ? "text-red-400 font-bold" : "text-emerald-400"}>
                <span>&gt; {log}</span>
              </div>
            ))}
          </div>

          <button
            onClick={triggerManualMutation}
            disabled={rebuildingCode}
            className="w-full py-2 bg-[#ff4d00] disabled:bg-zinc-900 text-black font-black font-mono text-[10px] tracking-widest uppercase transition-colors flex items-center justify-center gap-1.5 cursor-pointer rounded-none disabled:cursor-not-allowed"
          >
            {rebuildingCode ? (
              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Zap className="w-3.5 h-3.5 fill-black animate-bounce" />
            )}
            <span>{rebuildingCode ? "SEIZING WEBSOCKET CHANNELS..." : "OVERRIDE CODE DIRECTIVES (SENTIENT SYNAPSE)"}</span>
          </button>
        </div>

      </div>

    </div>
  );
}
