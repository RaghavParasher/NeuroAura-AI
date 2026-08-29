import React from 'react';
import { 
  Zap, 
  RotateCcw, 
  ShieldCheck,
  Battery
} from 'lucide-react';

interface CognitiveBatteryLabProps {
  batteryScore: number;
  onUpdateBattery: (score: number) => void;
}

export const CognitiveBatteryLab: React.FC<CognitiveBatteryLabProps> = ({
  batteryScore,
  onUpdateBattery,
}) => {
  const getPacingAdvice = () => {
    if (batteryScore < 40) {
      return {
        status: 'Low Spoons (Sensory Fatigue / Executive Block)',
        recommendation: 'Strict 1-task limit. Keep micro-steps under 2 minutes. Prioritize water and silence.',
        color: 'text-rose-400 border-rose-500/30 bg-rose-950/20',
      };
    } else if (batteryScore < 75) {
      return {
        status: 'Balanced Energy (Steady Flow State)',
        recommendation: 'Optimal time for structured study or work. Take 5-minute movement breaks every 25 mins.',
        color: 'text-aura-amber border-amber-500/30 bg-amber-950/20',
      };
    } else {
      return {
        status: 'Peak Hyperfocus (High Dopamine Reserve)',
        recommendation: 'Great window for creative deep work or ambitious coding. Channel energy into top goal.',
        color: 'text-aura-teal border-emerald-500/30 bg-emerald-950/20',
      };
    }
  };

  const advice = getPacingAdvice();

  return (
    <div className="aura-glass p-6 sm:p-8 rounded-3xl border border-white/[0.08] shadow-2xl space-y-6 animate-fade-in">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/[0.06]">
        <div>
          <div className="flex items-center space-x-2.5">
            <div className="p-2.5 rounded-2xl bg-aura-teal/20 text-aura-teal border border-aura-teal/30 shadow-neon-teal">
              <Battery className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-display font-bold text-lg text-white">
                Circadian Cognitive Battery & "Spoons" Pacing Lab
              </h3>
              <p className="text-xs text-slate-400 font-mono mt-0.5">
                Dynamic Workload Adjuster • Tailors Daily Task Pacing to Your True Neural Energy
              </p>
            </div>
          </div>
        </div>

        <button
          onClick={() => onUpdateBattery(75)}
          className="flex items-center space-x-2 px-3.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-white/10 text-xs font-mono self-start sm:self-auto transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset to 75% Baseline</span>
        </button>
      </div>

      {/* Energy Slider */}
      <div className="p-5 bg-slate-950/80 rounded-2xl border border-white/[0.06] space-y-3 font-mono text-xs">
        <div className="flex justify-between items-center">
          <span className="text-slate-300 font-bold flex items-center space-x-1.5">
            <Zap className="w-4 h-4 text-aura-teal" />
            <span>Current Mental Energy & Sensory Capacity ("Spoons")</span>
          </span>
          <span className="text-aura-teal font-bold text-sm">{batteryScore}% Capacity</span>
        </div>

        <input
          type="range"
          min="10"
          max="100"
          step="5"
          value={batteryScore}
          onChange={(e) => onUpdateBattery(Number(e.target.value))}
          className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-aura-teal"
        />

        <div className="flex justify-between text-[10px] text-slate-500">
          <span>10% (Meltdown / Burnout)</span>
          <span>50% (Standard Routine)</span>
          <span>100% (High Dopamine Flow)</span>
        </div>
      </div>

      {/* Dynamic Pacing Recommendation Card */}
      <div className={`p-5 rounded-2xl border ${advice.color} space-y-2`}>
        <div className="flex items-center space-x-2">
          <ShieldCheck className="w-4 h-4" />
          <span className="font-mono text-xs font-bold uppercase tracking-wider">
            {advice.status}
          </span>
        </div>
        <p className="text-xs text-slate-200 font-sans leading-relaxed">
          {advice.recommendation}
        </p>
      </div>

    </div>
  );
};
