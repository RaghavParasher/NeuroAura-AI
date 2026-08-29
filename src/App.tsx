import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { MetricStrip } from './components/MetricStrip';
import { SensoryThemeBar } from './components/SensoryThemeBar';
import { TaskDeconstructor } from './components/TaskDeconstructor';
import { VoiceMoodJournal } from './components/VoiceMoodJournal';
import { SoundHarmonizer } from './components/SoundHarmonizer';
import { CognitiveBatteryLab } from './components/CognitiveBatteryLab';
import { ExportWellnessModal } from './components/ExportWellnessModal';
import type { SensoryMode, DeconstructedTask, VoiceMoodEntry } from './types/neuro';
import { INITIAL_TASKS } from './services/defaultPresets';

export function App() {
  const [currentMode, setCurrentMode] = useState<SensoryMode>('adhd-flow');
  const [tasks, setTasks] = useState<DeconstructedTask[]>(INITIAL_TASKS);
  const [batteryScore, setBatteryScore] = useState<number>(75);
  const [isExportOpen, setIsExportOpen] = useState(false);
  const [journalEntries, setJournalEntries] = useState<VoiceMoodEntry[]>([
    {
      id: 'entry-default',
      timestamp: '10:45 AM',
      transcript: 'Feeling slightly overwhelmed by multiple project deadlines, but ready to break them down.',
      detectedEmotion: 'ADHD Scattered',
      energyScore: 65,
      groundingExercise: '⚡ Dopamine realignment: Pick just ONE micro-step and put on binaural alpha focus beats.',
    }
  ]);

  // Apply sensory mode body class for accessibility
  useEffect(() => {
    document.body.className = `theme-${currentMode}`;
  }, [currentMode]);

  // Add new deconstructed task
  const handleAddTask = (newTask: DeconstructedTask) => {
    setTasks(prev => [newTask, ...prev]);
  };

  // Toggle step completion & recalculate task progress
  const handleToggleStep = (taskId: string, stepId: string) => {
    setTasks(prev => prev.map(t => {
      if (t.id !== taskId) return t;

      const updatedSteps = t.steps.map(s => s.id === stepId ? { ...s, completed: !s.completed } : s);
      const completedCount = updatedSteps.filter(s => s.completed).length;
      const progressPercent = Math.round((completedCount / updatedSteps.length) * 100);

      return {
        ...t,
        steps: updatedSteps,
        completedCount,
        progressPercent,
      };
    }));
  };

  // Delete task
  const handleDeleteTask = (taskId: string) => {
    setTasks(prev => prev.filter(t => t.id !== taskId));
  };

  // Add voice journal entry
  const handleAddJournalEntry = (entry: VoiceMoodEntry) => {
    setJournalEntries(prev => [entry, ...prev]);
  };

  const completedTasksCount = tasks.reduce((acc, t) => acc + t.completedCount, 0);

  return (
    <div className="min-h-screen bg-aura-dark text-slate-100 flex flex-col font-sans relative selection:bg-aura-violet selection:text-white">
      
      {/* Top Navigation */}
      <Navbar
        currentMode={currentMode}
        onSelectMode={setCurrentMode}
        batteryScore={batteryScore}
        onOpenExport={() => setIsExportOpen(true)}
      />

      {/* Main Studio Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-7 space-y-7 relative z-10">
        
        {/* KPI Metrics */}
        <MetricStrip
          currentMode={currentMode}
          batteryScore={batteryScore}
          completedTasksCount={completedTasksCount}
        />

        {/* 4 Sensory UI Modes Switcher */}
        <SensoryThemeBar
          currentMode={currentMode}
          onSelectMode={setCurrentMode}
        />

        {/* Executive Dysfunction Task Deconstructor */}
        <TaskDeconstructor
          tasks={tasks}
          onAddTask={handleAddTask}
          onToggleStep={handleToggleStep}
          onDeleteTask={handleDeleteTask}
        />

        {/* Voice Mood & Cognitive Overwhelm Journal */}
        <VoiceMoodJournal
          entries={journalEntries}
          onAddEntry={handleAddJournalEntry}
        />

        {/* Binaural Sound Harmonizer */}
        <SoundHarmonizer />

        {/* Cognitive Battery & Spoons Pacing Lab */}
        <CognitiveBatteryLab
          batteryScore={batteryScore}
          onUpdateBattery={setBatteryScore}
        />

      </main>

      {/* Export Modal */}
      <ExportWellnessModal
        isOpen={isExportOpen}
        onClose={() => setIsExportOpen(false)}
        tasks={tasks}
        journalEntries={journalEntries}
        currentMode={currentMode}
        batteryScore={batteryScore}
      />

      {/* Footer */}
      <footer className="border-t border-white/[0.08] bg-aura-dark/90 backdrop-blur-xl py-6 mt-16 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400 font-mono">
          <div className="flex items-center space-x-2">
            <span className="font-bold text-white font-display text-sm">NeuroAura AI</span>
            <span>•</span>
            <span>Hacksocial 2026 Submission</span>
          </div>
          <div className="flex items-center space-x-3">
            <span className="px-2.5 py-1 rounded-full bg-aura-lavender/20 text-aura-lavender border border-aura-lavender/30">
              Adaptive Cognitive Health & Neurodiversity Studio
            </span>
          </div>
        </div>
      </footer>

    </div>
  );
}

export default App;
