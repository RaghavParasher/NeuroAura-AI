export type SensoryMode = 'calm-shield' | 'adhd-flow' | 'bionic-dyslexia' | 'deep-night';

export type CognitiveEnergyLevel = 'High (Full Spoons)' | 'Moderate (Balanced)' | 'Low (Sensory Overload)';

export interface MicroActionStep {
  id: string;
  stepNumber: number;
  title: string;
  durationMinutes: number;
  completed: boolean;
  dopamineReward: string;
}

export interface DeconstructedTask {
  id: string;
  originalGoal: string;
  category: 'Work' | 'Study' | 'Daily Life' | 'Creative' | 'Self-Care';
  cognitiveLoad: 'Low' | 'Medium' | 'High';
  steps: MicroActionStep[];
  completedCount: number;
  progressPercent: number;
}

export interface VoiceMoodEntry {
  id: string;
  timestamp: string;
  transcript: string;
  detectedEmotion: 'Calm & Grounded' | 'Sensory Overwhelm' | 'ADHD Scattered' | 'Deep Hyperfocus' | 'Mental Fatigue';
  energyScore: number; // 0 - 100
  groundingExercise: string;
}

export interface BinauralSoundscape {
  id: string;
  name: string;
  category: string;
  frequencyHz: string;
  description: string;
  colorClass: string;
}
