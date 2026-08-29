import React from 'react';
import { 
  Shield, 
  Zap, 
  BookOpen, 
  Moon, 
  Sliders
} from 'lucide-react';
import type { SensoryMode } from '../types/neuro';

interface SensoryThemeBarProps {
  currentMode: SensoryMode;
  onSelectMode: (mode: SensoryMode) => void;
}

export const SensoryThemeBar: React.FC<SensoryThemeBarProps> = ({
  currentMode,
  onSelectMode,
}) => {
  const modes: { id: SensoryMode; title: string; subtitle: string; icon: any; colorClass: string }[] = [
    {
      id: 'calm-shield',
      title: 'Calm Sensory Shield',
      subtitle: 'Autism & Overstimulation Filter • Zero Jitter Animations',
      icon: Shield,
      colorClass: 'text-aura-teal border-aura-teal/40 bg-aura-teal/10',
    },
    {
      id: 'adhd-flow',
      title: 'ADHD Dopamine Flow',
      subtitle: 'Gamified Micro-Rewards & Kinetic Task Streaks',
      icon: Zap,
      colorClass: 'text-aura-lavender border-aura-lavender/40 bg-aura-lavender/10 shadow-neon-lavender',
    },
    {
      id: 'bionic-dyslexia',
      title: 'Bionic Dyslexia Mode',
      subtitle: 'Enhanced Fixation Typography & Generous Line Spacing',
      icon: BookOpen,
      colorClass: 'text-aura-cyan border-aura-cyan/40 bg-aura-cyan/10',
    },
    {
      id: 'deep-night',
      title: 'Deep Focus Night',
      subtitle: 'OLED Pure Black • Low Blue-Light Circadian Calm',
      icon: Moon,
      colorClass: 'text-aura-violet border-aura-violet/40 bg-aura-violet/10',
    },
  ];

  return (
    <div className="aura-glass p-6 sm:p-7 rounded-3xl border border-white/[0.08] shadow-2xl space-y-4 animate-fade-in">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-white/[0.06]">
        <div>
          <h3 className="font-display font-bold text-lg text-white flex items-center space-x-2">
            <Sliders className="w-5 h-5 text-aura-lavender" />
            <span>Adaptive Sensory Interface Engine</span>
          </h3>
          <p className="text-xs text-slate-400 font-mono mt-0.5">
            Switch UI perception dynamics tailored to your current neuro-cognitive state
          </p>
        </div>

        <span className="text-[11px] font-mono text-aura-lavender bg-aura-lavender/10 px-3 py-1 rounded-full border border-aura-lavender/30 self-start sm:self-auto">
          1-Click Neuro-Accessibility
        </span>
      </div>

      {/* 4 Sensory Buttons Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {modes.map((m) => {
          const isSelected = currentMode === m.id;
          const Icon = m.icon;

          return (
            <button
              key={m.id}
              onClick={() => onSelectMode(m.id)}
              className={`p-4 rounded-2xl border text-left transition-all relative overflow-hidden group ${
                isSelected
                  ? `bg-slate-900/90 border-aura-lavender ring-2 ring-aura-lavender/50 shadow-neon-lavender`
                  : 'bg-slate-950/70 border-white/[0.06] hover:border-white/20 hover:bg-slate-900/80'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className={`p-2 rounded-xl border ${m.colorClass}`}>
                  <Icon className="w-4 h-4" />
                </div>
                {isSelected && (
                  <span className="text-[9px] font-mono font-bold px-2 py-0.5 rounded-full bg-aura-lavender/20 text-aura-lavender border border-aura-lavender/40 uppercase">
                    Active
                  </span>
                )}
              </div>

              <h4 className="text-sm font-bold text-white font-display leading-tight">
                {m.title}
              </h4>
              <p className="text-[10px] text-slate-400 font-sans mt-1 leading-relaxed">
                {m.subtitle}
              </p>
            </button>
          );
        })}
      </div>

    </div>
  );
};
