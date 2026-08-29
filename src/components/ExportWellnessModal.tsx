import React, { useState } from 'react';
import { 
  X, 
  Download, 
  Printer, 
  FileText, 
  Check, 
  Sparkles
} from 'lucide-react';
import confetti from 'canvas-confetti';
import type { DeconstructedTask, VoiceMoodEntry, SensoryMode } from '../types/neuro';

interface ExportWellnessModalProps {
  isOpen: boolean;
  onClose: () => void;
  tasks: DeconstructedTask[];
  journalEntries: VoiceMoodEntry[];
  currentMode: SensoryMode;
  batteryScore: number;
}

export const ExportWellnessModal: React.FC<ExportWellnessModalProps> = ({
  isOpen,
  onClose,
  tasks,
  journalEntries,
  currentMode,
  batteryScore,
}) => {
  const [downloaded, setDownloaded] = useState(false);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadMarkdown = () => {
    const md = `
# 🧠 NeuroAura AI — Daily Neuro-Wellness & Executive Routine Plan
*Sensory Mode: ${currentMode.toUpperCase()} | Cognitive Battery Spoons: ${batteryScore}%*
*Generated: ${new Date().toLocaleString()}*

---

## 🎯 Executive Dysfunction Micro-Step Tasks
${tasks.map(t => `
### ${t.originalGoal} (${t.category} • ${t.progressPercent}% Completed)
${t.steps.map(s => `- [${s.completed ? 'x' : ' '}] **${s.title}** (~${s.durationMinutes} mins) — *${s.dopamineReward}*`).join('\n')}
`).join('\n')}

---

## 🎙️ Voice & Cognitive Check-In Logs
${journalEntries.map(e => `
- **[${e.timestamp}] ${e.detectedEmotion} (Energy: ${e.energyScore}%)**
  *"${e.transcript}"*
  *Grounding Tip: ${e.groundingExercise}*
`).join('\n')}

---
*Created with NeuroAura AI — Adaptive Multi-Sensory Cognitive Health Studio.*
    `.trim();

    const blob = new Blob([md], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `NeuroAura_daily_wellness_plan.md`;
    a.click();
    URL.revokeObjectURL(url);

    setDownloaded(true);
    confetti({ particleCount: 35, spread: 60, origin: { y: 0.6 } });
    setTimeout(() => setDownloaded(false), 2000);
  };

  const handleDownloadJson = () => {
    const data = {
      date: new Date().toISOString(),
      currentMode,
      batteryScore,
      tasks,
      journalEntries,
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `NeuroAura_routine_schema.json`;
    a.click();
    URL.revokeObjectURL(url);

    setDownloaded(true);
    confetti({ particleCount: 35, spread: 60, origin: { y: 0.6 } });
    setTimeout(() => setDownloaded(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="aura-glass max-w-xl w-full p-6 sm:p-8 rounded-3xl border border-white/[0.12] shadow-2xl relative space-y-6">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-white/[0.08]">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 rounded-2xl bg-aura-lavender/20 text-aura-lavender border border-aura-lavender/30 shadow-neon-lavender">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-display font-bold text-lg text-white">
                Export Daily Neuro-Wellness Dossier
              </h3>
              <p className="text-xs text-slate-400 font-mono mt-0.5">
                Executive Action Roadmap • Voice Reflections • Spoons Schedule
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-900 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Action Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          
          <button
            onClick={handleDownloadMarkdown}
            className="p-4 rounded-2xl bg-slate-900/90 hover:bg-slate-800 border border-white/[0.08] hover:border-aura-lavender text-left transition-all group"
          >
            <FileText className="w-5 h-5 text-aura-lavender mb-2" />
            <div className="text-xs font-bold text-white font-mono">Markdown Plan</div>
            <p className="text-[10px] text-slate-400 font-mono mt-1">Full daily routine log</p>
          </button>

          <button
            onClick={handleDownloadJson}
            className="p-4 rounded-2xl bg-slate-900/90 hover:bg-slate-800 border border-white/[0.08] hover:border-aura-teal text-left transition-all group"
          >
            <Download className="w-5 h-5 text-aura-teal mb-2" />
            <div className="text-xs font-bold text-white font-mono">JSON Schema</div>
            <p className="text-[10px] text-slate-400 font-mono mt-1">Machine-readable data</p>
          </button>

          <button
            onClick={handlePrint}
            className="p-4 rounded-2xl bg-slate-900/90 hover:bg-slate-800 border border-white/[0.08] hover:border-aura-rose text-left transition-all group"
          >
            <Printer className="w-5 h-5 text-aura-rose mb-2" />
            <div className="text-xs font-bold text-white font-mono">Print Care Card</div>
            <p className="text-[10px] text-slate-400 font-mono mt-1">Printable desk sheet</p>
          </button>

        </div>

        {downloaded && (
          <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl flex items-center justify-center space-x-2 text-emerald-300 text-xs font-bold font-mono">
            <Check className="w-4 h-4" />
            <span>Wellness dossier exported successfully!</span>
          </div>
        )}

      </div>
    </div>
  );
};
