import type { DeconstructedTask, BinauralSoundscape } from '../types/neuro';

export const INITIAL_TASKS: DeconstructedTask[] = [
  {
    id: 'task-1',
    originalGoal: 'Organize messy workspace & clear desk clutter',
    category: 'Daily Life',
    cognitiveLoad: 'Medium',
    completedCount: 2,
    progressPercent: 50,
    steps: [
      {
        id: 's1',
        stepNumber: 1,
        title: 'Throw away 3 pieces of trash / wrappers into the bin',
        durationMinutes: 2,
        completed: true,
        dopamineReward: '🌟 Quick Win +20 XP',
      },
      {
        id: 's2',
        stepNumber: 2,
        title: 'Gather all cups and mugs and place them by the sink',
        durationMinutes: 2,
        completed: true,
        dopamineReward: '☕ Clean Surface Boost',
      },
      {
        id: 's3',
        stepNumber: 3,
        title: 'Stack loose paper and notebooks into one neat pile',
        durationMinutes: 3,
        completed: false,
        dopamineReward: '📚 Order Restored',
      },
      {
        id: 's4',
        stepNumber: 4,
        title: 'Wipe keyboard and mouse area with a quick tissue',
        durationMinutes: 2,
        completed: false,
        dopamineReward: '✨ Zen Workspace Unlocked',
      },
    ]
  },
  {
    id: 'task-2',
    originalGoal: 'Write and finalize the final semester project paper',
    category: 'Study',
    cognitiveLoad: 'High',
    completedCount: 1,
    progressPercent: 25,
    steps: [
      {
        id: 's2-1',
        stepNumber: 1,
        title: 'Open document and write down just 3 bullet points of what you did',
        durationMinutes: 3,
        completed: true,
        dopamineReward: '💡 Zero Friction Start',
      },
      {
        id: 's2-2',
        stepNumber: 2,
        title: 'Draft a messy 1-paragraph introduction (no editing allowed)',
        durationMinutes: 5,
        completed: false,
        dopamineReward: '📝 Words on Page Momentum',
      },
      {
        id: 's2-3',
        stepNumber: 3,
        title: 'Add 2 references or citations with copy-paste links',
        durationMinutes: 4,
        completed: false,
        dopamineReward: '🔗 Evidence Master',
      },
      {
        id: 's2-4',
        stepNumber: 4,
        title: 'Read conclusion aloud once to check flow',
        durationMinutes: 3,
        completed: false,
        dopamineReward: '🎯 Draft Complete!',
      },
    ]
  }
];

export const BINAURAL_SOUNDSCAPES: BinauralSoundscape[] = [
  {
    id: 'sound-1',
    name: '432 Hz Alpha Flow',
    category: 'Binaural Focus',
    frequencyHz: '432 Hz + 10 Hz Isochronic',
    description: 'Harmonizes prefrontal cortex activity to reduce cognitive fatigue and enhance ADHD hyperfocus.',
    colorClass: 'text-aura-lavender border-aura-lavender/30 bg-aura-lavender/10',
  },
  {
    id: 'sound-2',
    name: 'Pink Noise Sensory Shield',
    category: 'Sensory Shield',
    frequencyHz: '1/f Equal Energy Curve',
    description: 'Blurs erratic background noise (traffic, chatter) into a soothing constant frequency floor.',
    colorClass: 'text-aura-teal border-aura-teal/30 bg-aura-teal/10',
  },
  {
    id: 'sound-3',
    name: 'Gentle Forest Rain',
    category: 'Nature Resonance',
    frequencyHz: 'Ambient Rain Resonance',
    description: 'Soft raindrops on broad leaves activating the parasympathetic calming nervous system.',
    colorClass: 'text-aura-cyan border-aura-cyan/30 bg-aura-cyan/10',
  },
  {
    id: 'sound-4',
    name: 'Theta Twilight Reset',
    category: 'Overwhelm Grounding',
    frequencyHz: '6 Hz Theta Wave',
    description: 'Deep nervous system decompression after sensory meltdown or executive burnout.',
    colorClass: 'text-aura-rose border-aura-rose/30 bg-aura-rose/10',
  }
];
