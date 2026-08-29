import React, { useState } from 'react';
import { 
  Mic, 
  MicOff, 
  Heart, 
  Sparkles
} from 'lucide-react';
import confetti from 'canvas-confetti';
import type { VoiceMoodEntry } from '../types/neuro';
import { NeuroEngineService } from '../services/neuroEngine';

interface VoiceMoodJournalProps {
  entries: VoiceMoodEntry[];
  onAddEntry: (entry: VoiceMoodEntry) => void;
}

export const VoiceMoodJournal: React.FC<VoiceMoodJournalProps> = ({
  entries,
  onAddEntry,
}) => {
  const [isRecording, setIsRecording] = useState(false);
  const [typedText, setTypedText] = useState('');

  const handleToggleRecord = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert('Speech Recognition is not natively supported in this browser. Please use Chrome/Edge or type your journal below.');
      return;
    }

    if (isRecording) {
      setIsRecording(false);
      return;
    }

    try {
      // @ts-expect-error - Web Speech API prefix handling
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = 'en-US';

      setIsRecording(true);

      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        const newEntry = NeuroEngineService.analyzeVoiceSentiment(transcript);
        onAddEntry(newEntry);
        setIsRecording(false);
        confetti({ particleCount: 25, spread: 50, origin: { y: 0.6 } });
      };

      recognition.onerror = () => setIsRecording(false);
      recognition.onend = () => setIsRecording(false);
      recognition.start();
    } catch {
      setIsRecording(false);
    }
  };

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!typedText.trim()) return;

    const newEntry = NeuroEngineService.analyzeVoiceSentiment(typedText);
    onAddEntry(newEntry);
    setTypedText('');
    confetti({ particleCount: 25, spread: 50, origin: { y: 0.6 } });
  };

  return (
    <div className="aura-glass p-6 sm:p-8 rounded-3xl border border-white/[0.08] shadow-2xl space-y-6 animate-fade-in">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/[0.06]">
        <div>
          <div className="flex items-center space-x-2.5">
            <div className="p-2.5 rounded-2xl bg-aura-rose/20 text-aura-rose border border-aura-rose/30 shadow-neon-rose">
              <Heart className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-display font-bold text-lg text-white">
                Voice & Cognitive Overwhelm Check-In Journal
              </h3>
              <p className="text-xs text-slate-400 font-mono mt-0.5">
                Zero-Judgment Bio-Feedback • Voice Stream Speech-to-Text & Grounding Exercises
              </p>
            </div>
          </div>
        </div>

        {/* Voice Trigger Button */}
        <button
          onClick={handleToggleRecord}
          className={`flex items-center space-x-2 px-5 py-2.5 rounded-2xl text-xs font-mono font-bold transition-all ${
            isRecording
              ? 'bg-rose-500 text-white animate-pulse shadow-neon-rose'
              : 'bg-aura-rose/20 text-aura-rose hover:bg-aura-rose/30 border border-aura-rose/30'
          }`}
        >
          {isRecording ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
          <span>{isRecording ? 'Listening (Speak Your Mind)...' : 'Speak Voice Reflection'}</span>
        </button>
      </div>

      {/* Manual Type Form */}
      <form onSubmit={handleManualSubmit} className="flex gap-2">
        <input
          type="text"
          value={typedText}
          onChange={(e) => setTypedText(e.target.value)}
          placeholder="Or type how you're feeling right now (e.g. 'Feeling scattered and overwhelmed by work tasks')..."
          className="flex-1 px-4 py-2.5 bg-slate-950/80 rounded-xl border border-white/10 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-aura-rose"
        />
        <button
          type="submit"
          className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-white/10 text-xs font-mono text-slate-200 hover:text-white"
        >
          Analyze
        </button>
      </form>

      {/* Latest Journal Entries */}
      <div className="space-y-3">
        {entries.slice(0, 3).map((entry) => (
          <div 
            key={entry.id}
            className="p-5 bg-slate-950/90 rounded-2xl border border-white/[0.06] space-y-3"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-aura-rose/20 text-aura-rose border border-aura-rose/30 uppercase">
                  {entry.detectedEmotion}
                </span>
                <span className="text-[10px] font-mono text-slate-400">
                  Energy Score: {entry.energyScore}%
                </span>
              </div>
              <span className="text-xs font-mono text-slate-500">{entry.timestamp}</span>
            </div>

            <p className="text-xs text-slate-200 italic font-sans">
              "{entry.transcript}"
            </p>

            <div className="p-3 bg-slate-900/90 rounded-xl border border-white/[0.04] text-[11px] text-aura-calm font-sans flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-aura-teal shrink-0" />
              <span>{entry.groundingExercise}</span>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
