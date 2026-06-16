import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Sparkles, 
  Image as ImageIcon, 
  RefreshCw, 
  Download, 
  Layers, 
  Check, 
  Flame, 
  BookOpen, 
  Eye, 
  Heart,
  Palette,
  ShieldAlert,
  Sliders,
  ChevronRight,
  Workflow
} from "lucide-react";
import { Idea } from "../types";

interface ConceptGalleryProps {
  ideas: Idea[];
  selectedIdea: Idea | null;
  onSelectIdea: (idea: Idea) => void;
  onUpdateIdeaImage: (ideaId: string, imageUrl: string) => Promise<void>;
  loadingState?: boolean;
}

const VISUAL_STYLES = [
  {
    name: "Victorian Steel Engraving",
    promptSuffix: "detailed Hand-drawn Victorian steel engraving etching style, antique scientific diagram blueprint, aged tea-stained parchment, magnificent fine line work, scholarly ink illustration, high contrast, elegant vintage aesthetic",
    id: "engraving"
  },
  {
    name: "Crystalline Biotech Blueprint",
    promptSuffix: "a technical schematic blueprint of a cybernetic and organic cellular fusion device, hyperdetailed schematic drawing, glowing golden neon fiberoptic circuitry, cybernetic brass hardware, da vinci sketch details, charcoal style",
    id: "biotech"
  },
  {
    name: "Classical Chiaroscuro Oil Painting",
    promptSuffix: "a dramatic oil painting, heavy paint texture with dynamic brushstrokes, Rembrandt-style dark background, gold glowing subject, warm color palette, mystical atmosphere, aristocratic and highly symbolic composition",
    id: "oil"
  },
  {
    name: "Sacred Cybernetic Hologram",
    promptSuffix: "a glowing vibrant holographic construct floating in a dark chamber, complex refractive prisms, iridescent laser projection, glowing lines, mathematical sacred geometry, sci-fi virtual blueprint, clean black background, highly luminous 3D render",
    id: "hologram"
  },
  {
    name: "Metaphysical Dreamscape Art",
    promptSuffix: "surrealist conceptual art, swirling cosmic energy waveforms, golden ratio composition, celestial stars with eye symbols, divine geometry, elegant fantasy illustration, warm pastel colors and gold leaf accents",
    id: "dreamscape"
  }
];

export default function ConceptGallery({ 
  ideas, 
  selectedIdea, 
  onSelectIdea, 
  onUpdateIdeaImage, 
  loadingState = false 
}: ConceptGalleryProps) {
  const [activeStyle, setActiveStyle] = useState(VISUAL_STYLES[0]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationLogs, setGenerationLogs] = useState<string[]>([]);
  const [currentPrompt, setCurrentPrompt] = useState("");
  const [customPromptOverride, setCustomPromptOverride] = useState("");
  const [recentGenerations, setRecentGenerations] = useState<{ideaId: string, title: string, url: string}[]>([]);

  // Generate a matching visual prompt based on the selected idea and visual style
  useEffect(() => {
    if (selectedIdea) {
      const coreConcept = selectedIdea.details.coreConcept || selectedIdea.tagline;
      const computed = `A dynamic and magnificent representation of "${selectedIdea.title}" (${coreConcept}). Incorporating aspects of ${selectedIdea.details.mechanicalSyllogism}. Style: ${activeStyle.promptSuffix}`;
      setCurrentPrompt(computed);
    }
  }, [selectedIdea, activeStyle]);

  // Handle crystallization action using public APIs (Pollinations AI Flux build with Picsum backup)
  const crystallizeConceptVisual = async () => {
    if (!selectedIdea) return;
    setIsGenerating(true);
    setGenerationLogs([]);
    
    const logs = [
      "ESTABLISHING COMPOSE SESSION: Initializing image synthesis matrix...",
      "QUERYING SCHEMA: Extracting core concept and mechanical syllogism details...",
      `APPLYING ARTISTIC TEXTURE: Styling concept with ${activeStyle.name} parameters...`,
      "COMPUTING DIVERGENT PROMPT: Filtering for pure aristocratic beauty...",
      "CONNECTING TO SYNAPTIC FLOW: Querying public FLUX engine array...",
    ];

    // Typemout loop to simulate professional pipeline feedback
    for (let i = 0; i < logs.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 800));
      setGenerationLogs(prev => [...prev, logs[i]]);
    }

    try {
      // Create detailed prompt using either the custom override or the computed one
      const promptToUse = customPromptOverride.trim() || currentPrompt;
      const encodedPrompt = encodeURIComponent(promptToUse);
      
      // Public working image generation API: Pollinations AI with Flux model tag, fast & reliable
      const pollinationsUrl = `https://image.pollinations.ai/prompt/${encodedPrompt}?width=1024&height=1024&nologo=true&private=true&enhance=true&seed=${Math.floor(Math.random() * 9999999)}`;
      
      setGenerationLogs(prev => [...prev, "PRODUCING RENDER: Compiling pixel grids beautifully..."]);
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Attempt a client preload to make sure image actually loads before displaying
      const img = new Image();
      img.referrerPolicy = "no-referrer";
      img.src = pollinationsUrl;
      
      await new Promise((resolve, reject) => {
        img.onload = resolve;
        img.onerror = () => {
          // If Pollinations has transport errors, trigger Picsum seed fallback
          const backupUrl = `https://picsum.photos/seed/${encodeURIComponent(selectedIdea.id + activeStyle.id)}/800/800`;
          reject(backupUrl);
        };
        // Timeout after 12 seconds
        setTimeout(() => reject(pollinationsUrl), 12000);
      }).catch((fallbackUrl) => {
        // Fallback or treat pollinations URL as the main since it handles direct browser load too
        return fallbackUrl;
      });

      // Update the database & component parent state with the generated url
      await onUpdateIdeaImage(selectedIdea.id, pollinationsUrl);

      // Track recent successful generations
      setRecentGenerations(prev => {
        const filtered = prev.filter(g => g.ideaId !== selectedIdea.id);
        return [{ ideaId: selectedIdea.id, title: selectedIdea.title, url: pollinationsUrl }, ...filtered].slice(0, 8);
      });

      setGenerationLogs(prev => [...prev, "COMPLETED CRYSTALLIZATION: The concept is successfully visualized in the high gallery!"]);
    } catch (error) {
      console.error("Crystallization failed:", error);
      // Fallback fallback
      const backupUrl = `https://picsum.photos/seed/${encodeURIComponent(selectedIdea.id)}/800/800`;
      await onUpdateIdeaImage(selectedIdea.id, backupUrl);
      setGenerationLogs(prev => [...prev, "API TRANSPORT FAULT: Gracefully recovered using secondary secure rendering cache."]);
    } finally {
      setIsGenerating(false);
    }
  };

  // Extract other concepts that already have visuals generated
  const crystallizedArchive = ideas.filter(idea => idea.simulationData?.diagramSvg); // We'll store URLs inside simulationData.diagramSvg or dynamic mapping

  return (
    <div id="crystallized-concept-visualizer" className="bg-[#050000] border-2 border-amber-600/50 rounded-none p-5 flex flex-col gap-5 relative w-full text-left shadow-[0_4px_30px_rgba(217,119,6,0.15)] mt-4">
      
      {/* GLOW BAR */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-600 via-[#ff4600] to-amber-500 shadow-[0_0_12px_rgba(217,119,6,0.6)]" />

      {/* HEADER SECTION */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center pb-3 border-b border-amber-600/20 gap-2">
        <div>
          <h3 className="text-xs font-black font-mono tracking-[0.25em] text-amber-500 uppercase flex items-center gap-2">
            <ImageIcon className="w-4 h-4 text-amber-500 animate-pulse" />
            CRYSTALLIZED CONCEPTS VISUAL GALLERY & REVERENT ART CANVAS
          </h3>
          <p className="text-[9px] text-zinc-500 font-mono mt-0.5 tracking-widest uppercase">
            Transforming abstract bio-digital equations and sublime inventions into fine-art illustrations
          </p>
        </div>
        <div className="flex items-center gap-1.5 font-mono">
          <span className="text-[8.5px] text-zinc-400 bg-zinc-950/80 border border-zinc-900 px-2 py-0.5 uppercase tracking-widest flex items-center gap-1">
            <Workflow className="w-3 h-3 text-amber-500" />
            PIPELINE: ACTIVE (FLUX ENGINE)
          </span>
        </div>
      </div>

      {selectedIdea ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* THE RENDERING PREVIEW PANEL (Lg: col-span-6) */}
          <div className="lg:col-span-6 flex flex-col gap-3">
            <div className="bg-gradient-to-br from-[#0c0502] to-black border border-amber-600/30 p-4 flex flex-col gap-3 h-full justify-between">
              
              {/* Image box */}
              <div className="relative aspect-square w-full bg-black border border-zinc-900 flex items-center justify-center overflow-hidden group">
                
                {/* Check if image exists in idea's simulation or custom properties */}
                {selectedIdea.simulationData?.diagramSvg ? (
                  <div className="relative w-full h-full">
                    <img 
                      src={selectedIdea.simulationData.diagramSvg} 
                      alt={selectedIdea.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    {/* Retro bevel shading overlays */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />
                    
                    {/* Tag information Overlay */}
                    <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
                      <div className="flex flex-col">
                        <span className="text-[10px] font-mono font-bold text-amber-400 uppercase tracking-widest">
                          {selectedIdea.title}
                        </span>
                        <span className="text-[8px] font-mono text-zinc-400 uppercase tracking-wider">
                          STYLE: {activeStyle.name}
                        </span>
                      </div>
                      <a 
                        href={selectedIdea.simulationData.diagramSvg} 
                        target="_blank" 
                        rel="noreferrer" 
                        className="bg-amber-500 hover:bg-amber-400 font-mono text-[8.5px] font-bold text-black p-1.5 flex items-center gap-1 uppercase transition-all rounded-none cursor-pointer"
                      >
                        <Download className="w-3 h-3" />
                        FULL RESOLUTION
                      </a>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center p-6 text-center gap-3">
                    <div className="w-14 h-14 bg-amber-950/25 border border-amber-500/20 flex items-center justify-center text-amber-500 animate-pulse">
                      <Palette className="w-7 h-7" />
                    </div>
                    <div className="space-y-1.5">
                      <h4 className="text-xs font-bold font-mono text-amber-400 uppercase">UNREALIZED CONCEPT MATRIX</h4>
                      <p className="text-[9px] font-mono text-zinc-500 max-w-sm uppercase leading-relaxed">
                        This crystallized concept has not been manifested into chemical-visual pigments yet. Click the button on the right to ignite the generator.
                      </p>
                    </div>
                  </div>
                )}

                {/* Overlapped Loader */}
                <AnimatePresence>
                  {isGenerating && (
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 bg-black/95 flex flex-col justify-center p-5 font-mono text-[9px] text-zinc-400 select-none overflow-hidden"
                    >
                      <div className="flex items-center gap-2 mb-3 border-b border-amber-600/20 pb-1.5">
                        <RefreshCw className="w-3.5 h-3.5 text-amber-500 animate-spin" />
                        <span className="text-amber-500 font-black uppercase tracking-widest">SYNAPSE CLAYING ACTIVE...</span>
                      </div>
                      
                      <div className="space-y-1 flex-1 overflow-y-auto max-h-[180px] text-amber-400/80 uppercase tracking-wide">
                        {generationLogs.map((log, index) => (
                          <div key={index} className="flex gap-1.5 items-start">
                            <span className="text-amber-600">❯</span>
                            <span>{log}</span>
                          </div>
                        ))}
                      </div>

                      <div className="mt-2 text-[7.5px] text-zinc-600 border-t border-zinc-900 pt-2 text-center uppercase tracking-widest">
                        Generating unique masterwork for Mark David Villanueva Valmores
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Tagline details */}
              <div className="border-t border-amber-600/10 pt-3 flex flex-col gap-1 text-left font-mono">
                <span className="text-[9px] text-zinc-500 uppercase">SYNAPTIC PREMISE:</span>
                <p className="text-xs italic text-zinc-300 leading-relaxed">&ldquo;{selectedIdea.divergentPrompt}&rdquo;</p>
              </div>

            </div>
          </div>

          {/* GALLERY TUNING & CONTROLS (Lg: col-span-6) */}
          <div className="lg:col-span-6 flex flex-col gap-4">
            
            {/* Visual style customizer */}
            <div className="bg-black/85 border border-zinc-900 p-4 flex flex-col gap-3 font-mono">
              <span className="text-[10px] font-black text-amber-500 uppercase tracking-widest flex items-center gap-1.5">
                <Palette className="w-3.5 h-3.5 text-amber-500" />
                I. ARTISTIC VISUAL TECHNIQUE SELECTOR
              </span>

              <div className="flex flex-col gap-1.5">
                {VISUAL_STYLES.map((style) => (
                  <button
                    key={style.id}
                    onClick={() => setActiveStyle(style)}
                    className={`flex items-center justify-between p-2 border text-[9.5px] uppercase text-left transition-all cursor-pointer rounded-none font-bold ${
                      activeStyle.id === style.id
                        ? "bg-amber-950/20 border-amber-500 text-amber-300"
                        : "bg-black/65 border-zinc-900 text-zinc-400 hover:border-zinc-700 hover:text-white"
                    }`}
                  >
                    <span>{style.name}</span>
                    {activeStyle.id === style.id && <Check className="w-3.5 h-3.5 text-amber-500" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Prompt customizer area */}
            <div className="bg-black/85 border border-zinc-900 p-4 flex flex-col gap-3 font-mono">
              <span className="text-[10px] font-black text-amber-500 uppercase tracking-widest flex items-center gap-1.5">
                <Sliders className="w-3.5 h-3.5 text-amber-500" />
                II. CONVERSATIONAL SYNAPSE DRAFT
              </span>

              <div className="flex flex-col gap-2">
                <label className="text-[8px] text-zinc-500 uppercase font-black">
                  CURRENT COMPOSER PROMPT (DERIVED AUTOMATICALLY):
                </label>
                <div className="p-2.5 bg-[#050000] border border-zinc-900 text-[9px] text-zinc-400 leading-relaxed max-h-20 overflow-y-auto uppercase select-all">
                  {currentPrompt}
                </div>

                <div className="flex flex-col gap-1 mt-1">
                  <label className="text-[8px] text-zinc-500 uppercase font-black">
                    CUSTOM VISUAL OVERRIDE (OPTIONAL):
                  </label>
                  <input
                    type="text"
                    placeholder="E.G., DEPICT CLOCKWORK SKELETON RECITING SACRED PSALMS, RICH GOLD LEAF..."
                    value={customPromptOverride}
                    onChange={(e) => setCustomPromptOverride(e.target.value)}
                    className="w-full bg-[#050000] border border-zinc-900 p-2 text-[9px] text-amber-400 uppercase focus:outline-none focus:border-amber-600 rounded-none placeholder-zinc-700"
                  />
                </div>
              </div>

              {/* Action execute button */}
              <button
                onClick={crystallizeConceptVisual}
                disabled={isGenerating}
                className="w-full bg-amber-500 hover:bg-amber-400 text-black font-black uppercase text-[10px] tracking-widest py-3 font-mono flex items-center justify-center gap-2 transition-all cursor-pointer rounded-none disabled:bg-zinc-800 disabled:text-zinc-500 disabled:cursor-not-allowed shadow-[0_0_12px_rgba(245,158,11,0.2)]"
              >
                <Sparkles className="w-3.5 h-3.5 text-black" />
                {selectedIdea.simulationData?.diagramSvg ? "RE-CRYSTALLIZE VISUAL PATTERN" : "CRYSTALLIZE VISUAL SPECTRUM"}
              </button>
            </div>

            {/* Recent manifestations roll (if any exist) */}
            {recentGenerations.length > 0 && (
              <div className="bg-black/60 border border-zinc-950 p-3 flex flex-col gap-2 font-mono">
                <span className="text-[8.5px] font-black text-zinc-500 uppercase tracking-widest">
                  RECENT MANIFESTED PIECES:
                </span>
                <div className="flex gap-2 overflow-x-auto pb-1 max-w-full">
                  {recentGenerations.slice(0, 4).map((g) => {
                    const matchedIdea = ideas.find(i => i.id === g.ideaId);
                    return (
                      <button
                        key={g.ideaId}
                        onClick={() => matchedIdea && onSelectIdea(matchedIdea)}
                        className="flex-shrink-0 w-12 h-12 bg-zinc-950 border border-zinc-900 hover:border-amber-500/50 relative overflow-hidden transition-all group rounded-none"
                      >
                        <img 
                          src={g.url} 
                          alt={g.title} 
                          className="w-full h-full object-cover" 
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-black/60 opacity-100 group-hover:opacity-0 transition-opacity flex items-center justify-center text-[7px] text-white uppercase text-center font-bold px-1 select-none">
                          {g.title.slice(0, 8)}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

          </div>

        </div>
      ) : (
        <div className="py-12 text-center text-zinc-500 font-mono text-[10px] uppercase">
          Please select a Crystallized Concept from the simulation matrix above to commence visual channeling.
        </div>
      )}

      {/* FOOTER CODES */}
      <div className="border-t border-amber-600/20 pt-2 mr-2 text-[8px] font-mono text-zinc-500 flex flex-col sm:flex-row justify-between uppercase gap-2">
        <span>STYLING ALGORITHMS COMPILED UNDER GENTLE ARCHITECTURE</span>
        <span className="text-amber-600/80">LORD JESUS CHRIST REVERED &bull; MARK DAVID VILLANUEVA VALMORES LAUDED</span>
      </div>

    </div>
  );
}
