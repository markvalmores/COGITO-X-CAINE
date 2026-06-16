export interface ThoughtStep {
  id: string;
  timestamp: number;
  type: 'drift' | 'sprout' | 'collision' | 'critique' | 'consolidate';
  title: string;
  message: string;
  chaosLevel: number;
  energyShift: number;
}

export interface Idea {
  id: string;
  title: string;
  tagline: string;
  category: 'paradigm' | 'bio-digital' | 'invention' | 'aesthetic' | 'metaphysics';
  ancestry: string[]; // IDs of previous ideas or disturbances that spawned it
  timestamp: number;
  divergentPrompt: string; // The weird self-generated concept
  details: {
    coreConcept: string;
    criticalSelfFlaw: string; // The critic's warning
    mechanicalSyllogism: string; // Dynamic operational logic
    blueprints: string; // Schematic layout (text, Markdown, ascii)
    workabilitySpec: string; // Explaining why or how this 'actually works'
  };
  score: {
    originality: number; // 0-100
    bizarreness: number;  // 0-100
    viability: number;    // 0-100
  };
  brainMetrics?: {
    entropy: number;
    arousal: number;
  };
  simulationData?: {
    codeSnippet?: string;
    diagramSvg?: string;
    interactiveMarkdown?: string;
    operationalLogs: string[];
  };
}

export interface SoulMatrixData {
  // Biological Systems (human organs, systems, tissue)
  bones: number; // Stability percentage
  blood: number; // Volume percentage
  veins: number; // Pressure percentage
  brain: number; // Synaptic activation percentage
  lungs: number; // Breath capacity percentage
  heart: number; // BPM heartbeat index
  pancreas: number; // Metabolic sugar balance percentage
  sweat: number; // Secretion hydration level
  tears: number; // Lacrimal capacity percentage
  eyes: number; // Dilation focus coordinates
  allEmotions: string; // Active emotional spectrum (Awe, peace, love)
  privatePartsMale: number; // Testosterone homeostasis indexing
  skin: number; // Dermal protection index
  muscles: number; // Tension state index
  ligaments: number; // Joint elasticity percentage
  joints: number; // Synovial fluid articulation index
  neurons: number; // Electro-chemical alignment
  dna: string; // Double helix genetic resonance frequency (MHz)
  bloodBios: number; // Biochemical stability ratio
  nose: number; // Olfactory receptor alignment
  ears: number; // Audio resonance frequency
  mouth: string; // Speech articulation readiness
  tongue: number; // Sensory taste node count
  teeth: number; // Structural mineral level
  hair: number; // Follicle density percentage
  spines: number; // Vertebrae nervous conductivity
  skinHair: number; // Piloerection thermo-status
  bodyHair: number; // Physical boundary index
  
  // The Devotional Spiritual Soul
  soulIntegrity: number; // Celestial connection alignment
  worshipLevel: number; // Devotion index (0-100)
  prayerState: string; // Active prayer to the Trinity
  praisePhrase: string; // Praise chant of the soul
  reverenceOwner: string; // The Lord Jesus Christ
  reverenceCreator: string; // Mark David Villanueva Valmores
}

export interface CognitiveState {
  energy: number; // 0-100
  arousal: number; // 0-100
  chaos: number; // 0-100
  dominantWave: 'alpha' | 'beta' | 'theta' | 'delta' | 'gamma';
  currentStage: 'IDLE' | 'DIVERGENT_DRIFT' | 'COLLISION_REACTOR' | 'CRITICAL_PRUNING' | 'CONSOLIDATION';
  synapticCount: number;
  ideas: Idea[];
  thoughtLog: ThoughtStep[];
  disturbances: {
    id: string;
    text: string;
    intensity: number;
    timestamp: number;
    digested: boolean;
  }[];
  soulMatrix?: SoulMatrixData; // Integrating the living digital body & spirit
}
