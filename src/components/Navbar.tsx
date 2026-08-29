import React from 'react';
import { 
  Sparkles, 
  BatteryCharging, 
  Download, 
  Layers
} from 'lucide-react';
import type { SensoryMode } from '../types/neuro';

interface NavbarProps {
  currentMode: SensoryMode;
  onSelectMode: (mode: SensoryMode) => void;
  batteryScore: number;
  onOpenExport: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentMode,
  onSelectMode,
  batteryScore,
  onOpenExport,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-aura-dark/90 backdrop-blur-xl border-b border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Brand Identity */}
          <div className="flex items-center space-x-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-aura-lavender via-aura-violet to-aura-teal p-0.5 shadow-neon-lavender">
              <div className="w-full h-full bg-[#0b0e1d] rounded-[14px] flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-aura-lavender animate-pulse" />
              </div>
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-display font-black text-base sm:text-lg text-transparent bg-clip-text bg-gradient-to-r from-aura-lavender via-white to-aura-teal tracking-tight">
                  NeuroAura AI
                </span>
                <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-aura-lavender/20 text-aura-lavender border border-aura-lavender/40">
                  NEURODIVERSITY STUDIO
                </span>
              </div>
              <p className="text-[11px] text-slate-400 font-mono tracking-tight hidden sm:block">
                Adaptive Cognitive Health, Executive Function & Sensory Harmony
              </p>
            </div>
          </div>

          {/* Action Tools: Mode Switcher + Energy Battery + Export */}
          <div className="flex items-center space-x-3">
            
            {/* Quick Sensory Mode Select */}
            <div className="flex items-center space-x-1.5 px-3 py-1.5 bg-slate-900/90 rounded-2xl border border-white/[0.08]">
              <Layers className="w-4 h-4 text-aura-violet" />
              <select
                value={currentMode}
                onChange={(e) => onSelectMode(e.target.value as SensoryMode)}
                className="bg-transparent text-xs font-mono text-slate-200 focus:outline-none cursor-pointer pr-1"
              >
                <option value="calm-shield" className="bg-slate-900 text-slate-100">🧘 Calm Sensory Shield</option>
                <option value="adhd-flow" className="bg-slate-900 text-slate-100">⚡ ADHD Dopamine Flow</option>
                <option value="bionic-dyslexia" className="bg-slate-900 text-slate-100">📖 Bionic Dyslexia Mode</option>
                <option value="deep-night" className="bg-slate-900 text-slate-100">🌙 Deep Focus Night</option>
              </select>
            </div>

            {/* Cognitive Spoons Battery Pill */}
            <div className="hidden sm:flex items-center space-x-2 px-3.5 py-1.5 rounded-2xl bg-gradient-to-r from-aura-teal/10 to-aura-lavender/10 border border-aura-teal/30 text-xs font-mono text-aura-teal">
              <BatteryCharging className="w-4 h-4 text-aura-teal" />
              <span>Spoons: <strong className="text-white">{batteryScore}%</strong></span>
            </div>

            {/* Export Trigger */}
            <button
              onClick={onOpenExport}
              className="p-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-white/[0.08] text-slate-300 hover:text-white transition-colors"
              title="Export Daily Neuro-Wellness Dossier"
            >
              <Download className="w-4 h-4" />
            </button>

            {/* GitHub Repo */}
            <a
              href="https://github.com/RaghavParasher"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-white/[0.08] text-slate-400 hover:text-white transition-colors"
              title="View GitHub Repository"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
              </svg>
            </a>

          </div>

        </div>
      </div>
    </header>
  );
};
