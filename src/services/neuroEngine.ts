import type { DeconstructedTask, VoiceMoodEntry } from '../types/neuro';

export class NeuroEngineService {
  static deconstructGoal(goal: string, category: 'Work' | 'Study' | 'Daily Life' | 'Creative' | 'Self-Care' = 'Daily Life'): DeconstructedTask {
    const taskId = `task-${Date.now()}`;
    const cleanGoal = goal.trim() || 'New Goal';

    return {
      id: taskId,
      originalGoal: cleanGoal,
      category,
      cognitiveLoad: 'Medium',
      completedCount: 0,
      progressPercent: 0,
      steps: [
        {
          id: `${taskId}-1`,
          stepNumber: 1,
          title: `Step 1: Set up the environment for "${cleanGoal.slice(0, 30)}..." and eliminate 1 distraction`,
          durationMinutes: 2,
          completed: false,
          dopamineReward: '🌟 Barrier Broken +15 XP',
        },
        {
          id: `${taskId}-2`,
          stepNumber: 2,
          title: `Step 2: Do the single easiest 2-minute starting action without judging quality`,
          durationMinutes: 2,
          completed: false,
          dopamineReward: '⚡ Momentum Ignited',
        },
        {
          id: `${taskId}-3`,
          stepNumber: 3,
          title: `Step 3: Complete the main core effort chunk (stop as soon as timer dings)`,
          durationMinutes: 5,
          completed: false,
          dopamineReward: '🎯 Core Victory Achieved',
        },
        {
          id: `${taskId}-4`,
          stepNumber: 4,
          title: `Step 4: Take a deep breath, drink water, and mark this checkpoint finished`,
          durationMinutes: 1,
          completed: false,
          dopamineReward: '✨ Dopamine Masterclass!',
        },
      ]
    };
  }

  static analyzeVoiceSentiment(transcript: string): VoiceMoodEntry {
    const text = transcript.toLowerCase();

    let detectedEmotion: VoiceMoodEntry['detectedEmotion'] = 'Calm & Grounded';
    let energyScore = 75;
    let groundingExercise = 'Maintain your flow state with 432Hz ambient sound resonance.';

    if (text.includes('tired') || text.includes('exhausted') || text.includes('drained') || text.includes('burnout')) {
      detectedEmotion = 'Mental Fatigue';
      energyScore = 30;
      groundingExercise = '🔋 Low battery detected. Switch to Calm Sensory Shield mode and take a 5-minute non-sleep deep rest (NSDR).';
    } else if (text.includes('overwhelmed') || text.includes('stress') || text.includes('too much') || text.includes('panic') || text.includes('loud')) {
      detectedEmotion = 'Sensory Overwhelm';
      energyScore = 40;
      groundingExercise = '🛡️ Sensory overload protocol: Dim screen brightness, activate Pink Noise, and perform 4-7-8 box breathing.';
    } else if (text.includes('scattered') || text.includes('distracted') || text.includes('cant focus') || text.includes("can't focus") || text.includes('jump')) {
      detectedEmotion = 'ADHD Scattered';
      energyScore = 55;
      groundingExercise = '⚡ Dopamine realignment: Pick just ONE micro-step and put on binaural alpha focus beats.';
    } else if (text.includes('flow') || text.includes('excited') || text.includes('building') || text.includes('locked in') || text.includes('coding')) {
      detectedEmotion = 'Deep Hyperfocus';
      energyScore = 95;
      groundingExercise = '🚀 Peak hyperfocus state active. Remember to hydrate and keep posture relaxed.';
    }

    return {
      id: `entry-${Date.now()}`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      transcript: transcript.trim(),
      detectedEmotion,
      energyScore,
      groundingExercise,
    };
  }
}
