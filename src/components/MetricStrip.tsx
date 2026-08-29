import React from 'react';
import { 
  ShieldCheck, 
  Zap, 
  Smile, 
  Layers 
} from 'lucide-react';
import type { SensoryMode } from '../types/neuro';

interface MetricStripProps {
  currentMode: SensoryMode;
  batteryScore: number;
  completedTasksCount: number;
}

export const MetricStrip: React.FC<MetricStripProps> = ({
  currentMode,
  batteryScore,
  completedTasksCount,
}) => {
  const getModeTitle = () => {
    switch (currentMode) {
      case 'calm-shield': return 'Sensory Shield Active';
      case 'adhd-flow': return 'ADHD Dopamine Flow';
      case 'bionic-dyslexia': return 'Bionic Reading Mode';
      case 'deep-night': return 'Deep Focus Night';
    }
  };

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      
      {/* 1. Cognitive Energy Spoons */}
      <div className="aura-glass p-5 rounded-2xl border border-white/[0.08] relative overflow-hidden group hover:border-aura-teal/40 transition-all">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">Cognitive Battery</span>
          <div className="p-2 rounded-xl bg-aura-teal/10 text-aura-teal">
            <Zap className="w-4 h-4" />
          </div>
        </div>
        <div className="mt-2 flex items-baseline space-x-2">
          <span className="text-2xl sm:text-3xl font-bold font-mono text-white">
            {batteryScore}%
          </span>
          <span className="text-xs font-mono text-aura-teal">Spoons Capacity</span>
        </div>
        <div className="flex items-center justify-between mt-3 text-[10px] font-mono">
          <span className="text-slate-400">Pacing: <strong>Adaptive</strong></span>
          <span className="text-emerald-400 font-bold">Resilient</span>
        </div>
      </div>

      {/* 2. Dopamine Momentum Points */}
      <div className="aura-glass p-5 rounded-2xl border border-aura-lavender/30 relative overflow-hidden shadow-neon-lavender">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-mono text-aura-lavender uppercase tracking-wider font-bold">
            Dopamine Momentum
          </span>
          <div className="p-2 rounded-xl bg-gradient-to-br from-aura-lavender to-aura-violet text-white">
            <Smile className="w-4 h-4" />
          </div>
        </div>
        <div className="mt-2 flex items-baseline space-x-2">
          <span className="text-2xl sm:text-3xl font-black font-mono text-transparent bg-clip-text bg-gradient-to-r from-aura-lavender via-white to-aura-violet">
            +{completedTasksCount * 25 + 40} XP
          </span>
          <span className="text-xs font-mono text-slate-400">Micro-Wins</span>
        </div>
        <div className="flex items-center justify-between mt-3 text-[10px] font-mono">
          <span className="text-slate-400">Streak: <strong>4 Consecutive</strong></span>
          <span className="text-aura-lavender font-bold">Flow Locked</span>
        </div>
      </div>

      {/* 3. Sensory Mode State */}
      <div className="aura-glass p-5 rounded-2xl border border-white/[0.08] relative overflow-hidden group hover:border-aura-violet/40 transition-all">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">Sensory Filter</span>
          <div className="p-2 rounded-xl bg-aura-violet/10 text-aura-violet">
            <Layers className="w-4 h-4" />
          </div>
        </div>
        <div className="mt-2 flex items-baseline space-x-2">
          <span className="text-sm sm:text-base font-bold font-display text-white truncate">
            {getModeTitle()}
          </span>
        </div>
        <div className="flex items-center justify-between mt-4 text-[10px] font-mono">
          <span className="text-slate-400">Zero Overwhelm</span>
          <span className="text-aura-teal font-bold">Optimized</span>
        </div>
      </div>

      {/* 4. Executive Dysfunction Barrier */}
      <div className="aura-glass p-5 rounded-2xl border border-white/[0.08] relative overflow-hidden group hover:border-emerald-500/40 transition-all">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">Executive Barrier</span>
          <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400">
            <ShieldCheck className="w-4 h-4" />
          </div>
        </div>
        <div className="mt-2 flex items-baseline space-x-2">
          <span className="text-xl sm:text-2xl font-bold font-mono text-emerald-400">
            MINIMAL
          </span>
          <span className="text-xs font-mono text-slate-400">2-Min Steps</span>
        </div>
        <div className="flex items-center justify-between mt-3 text-[10px] font-mono">
          <span className="text-slate-400">Frictionless Flow</span>
          <span className="text-emerald-400 font-bold">100% Achievable</span>
        </div>
      </div>

    </div>
  );
};
