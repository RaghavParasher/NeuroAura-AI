import React, { useState } from 'react';
import { 
  Sparkles, 
  Plus, 
  Trash2, 
  Clock, 
  Award,
  Layers
} from 'lucide-react';
import confetti from 'canvas-confetti';
import type { DeconstructedTask } from '../types/neuro';
import { NeuroEngineService } from '../services/neuroEngine';

interface TaskDeconstructorProps {
  tasks: DeconstructedTask[];
  onAddTask: (newTask: DeconstructedTask) => void;
  onToggleStep: (taskId: string, stepId: string) => void;
  onDeleteTask: (taskId: string) => void;
}

export const TaskDeconstructor: React.FC<TaskDeconstructorProps> = ({
  tasks,
  onAddTask,
  onToggleStep,
  onDeleteTask,
}) => {
  const [goalInput, setGoalInput] = useState('');
  const [category, setCategory] = useState<DeconstructedTask['category']>('Daily Life');

  const handleDeconstruct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!goalInput.trim()) return;

    const newTask = NeuroEngineService.deconstructGoal(goalInput, category);
    onAddTask(newTask);
    setGoalInput('');
    confetti({ particleCount: 30, spread: 60, origin: { y: 0.6 } });
  };

  const handleStepClick = (taskId: string, stepId: string, currentCompleted: boolean) => {
    onToggleStep(taskId, stepId);
    if (!currentCompleted) {
      confetti({ particleCount: 25, spread: 45, origin: { y: 0.7 } });
    }
  };

  return (
    <div className="aura-glass p-6 sm:p-8 rounded-3xl border border-white/[0.08] shadow-2xl space-y-6 animate-fade-in">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/[0.06]">
        <div>
          <div className="flex items-center space-x-2.5">
            <div className="p-2.5 rounded-2xl bg-aura-lavender/20 text-aura-lavender border border-aura-lavender/30 shadow-neon-lavender">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-display font-bold text-lg text-white">
                Executive Dysfunction Task Deconstructor
              </h3>
              <p className="text-xs text-slate-400 font-mono mt-0.5">
                AI Cognitive Barrier Breaker • Transforms Overwhelming Goals into 2-Minute Micro-Actions
              </p>
            </div>
          </div>
        </div>

        <span className="text-[11px] font-mono text-aura-teal bg-aura-teal/10 px-3 py-1 rounded-full border border-aura-teal/30 self-start sm:self-auto">
          Dopamine-Optimized Pacing
        </span>
      </div>

      {/* Input Form */}
      <form onSubmit={handleDeconstruct} className="p-4 bg-slate-950/80 rounded-2xl border border-white/[0.06] space-y-3">
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={goalInput}
            onChange={(e) => setGoalInput(e.target.value)}
            placeholder="Type a daunting, overwhelming task (e.g., 'Clean out entire chaotic closet & organize shoes')..."
            className="flex-1 px-4 py-3 bg-slate-900/90 rounded-xl border border-white/10 text-xs sm:text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-aura-lavender transition-colors"
          />

          <div className="flex items-center space-x-2">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as any)}
              className="px-3 py-3 bg-slate-900 text-xs font-mono text-slate-300 rounded-xl border border-white/10 focus:outline-none cursor-pointer"
            >
              <option value="Daily Life">Daily Life</option>
              <option value="Study">Study</option>
              <option value="Work">Work</option>
              <option value="Creative">Creative</option>
              <option value="Self-Care">Self-Care</option>
            </select>

            <button
              type="submit"
              className="flex items-center space-x-2 px-5 py-3 rounded-xl bg-gradient-to-r from-aura-lavender to-aura-violet hover:opacity-90 text-white font-bold text-xs shadow-neon-lavender transition-all shrink-0 hover:scale-105 active:scale-95"
            >
              <Plus className="w-4 h-4" />
              <span>Deconstruct</span>
            </button>
          </div>
        </div>
      </form>

      {/* Tasks List */}
      <div className="space-y-4">
        {tasks.map((task) => (
          <div 
            key={task.id}
            className="p-5 sm:p-6 bg-slate-950/90 rounded-3xl border border-white/[0.06] hover:border-aura-lavender/30 space-y-4 transition-all"
          >
            {/* Task Card Header */}
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <span className="text-[9px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-aura-violet/20 text-aura-violet border border-aura-violet/30 uppercase">
                    {task.category}
                  </span>
                  <span className="text-[10px] font-mono text-slate-500 flex items-center space-x-1">
                    <Layers className="w-3 h-3 text-slate-500" />
                    <span>Cognitive Load: {task.cognitiveLoad}</span>
                  </span>
                </div>
                <h4 className="text-sm sm:text-base font-bold text-white font-display">
                  {task.originalGoal}
                </h4>
              </div>

              <button
                onClick={() => onDeleteTask(task.id)}
                className="p-2 text-slate-500 hover:text-rose-400 rounded-xl hover:bg-slate-900 transition-colors"
                title="Delete task"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            {/* Progress Bar */}
            <div className="space-y-1.5 font-mono text-xs">
              <div className="flex justify-between text-[11px]">
                <span className="text-slate-400">
                  Micro-Steps Finished: {task.steps.filter(s => s.completed).length} / {task.steps.length}
                </span>
                <span className="text-aura-teal font-bold">{task.progressPercent}% Completed</span>
              </div>
              <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden">
                <div 
                  className="bg-gradient-to-r from-aura-lavender via-aura-violet to-aura-teal h-full rounded-full transition-all duration-500"
                  style={{ width: `${task.progressPercent}%` }}
                />
              </div>
            </div>

            {/* Micro-Steps Checkboxes */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
              {task.steps.map((step) => (
                <div
                  key={step.id}
                  onClick={() => handleStepClick(task.id, step.id, step.completed)}
                  className={`p-3 rounded-2xl border flex items-start space-x-3 cursor-pointer transition-all ${
                    step.completed
                      ? 'bg-emerald-950/20 border-emerald-500/30 text-slate-400'
                      : 'bg-slate-900/80 hover:bg-slate-900 border-white/[0.04] text-slate-200 hover:border-aura-lavender/40'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={step.completed}
                    onChange={() => {}}
                    className="mt-1 rounded border-white/20 text-aura-lavender focus:ring-0 cursor-pointer"
                  />
                  <div className="flex-1 min-w-0">
                    <p className={`text-xs font-sans leading-snug ${step.completed ? 'line-through text-slate-500' : 'text-slate-200'}`}>
                      {step.title}
                    </p>
                    <div className="flex items-center space-x-2 mt-1.5 text-[10px] font-mono">
                      <span className="text-slate-400 flex items-center space-x-1">
                        <Clock className="w-3 h-3 text-aura-teal" />
                        <span>~{step.durationMinutes} mins</span>
                      </span>
                      <span className="text-aura-lavender font-bold flex items-center space-x-1">
                        <Award className="w-3 h-3" />
                        <span>{step.dopamineReward}</span>
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>
        ))}
      </div>

    </div>
  );
};
