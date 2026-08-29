import React, { useState, useEffect, useRef } from 'react';
import { 
  Headphones, 
  Play, 
  Square, 
  Volume2, 
  Radio
} from 'lucide-react';
import type { BinauralSoundscape } from '../types/neuro';
import { BINAURAL_SOUNDSCAPES } from '../services/defaultPresets';

export const SoundHarmonizer: React.FC = () => {
  const [activeSoundId, setActiveSoundId] = useState<string | null>(null);
  const [volume, setVolume] = useState<number>(0.2);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const oscRef = useRef<OscillatorNode | null>(null);
  const gainRef = useRef<GainNode | null>(null);

  // Stop Audio
  const stopAudio = () => {
    if (oscRef.current) {
      try {
        oscRef.current.stop();
        oscRef.current.disconnect();
      } catch {}
      oscRef.current = null;
    }
    setActiveSoundId(null);
  };

  // Play Synthesized Ambient Tone
  const playAudio = (sound: BinauralSoundscape) => {
    stopAudio();

    try {
      // @ts-expect-error - AudioContext webkit prefix handling
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx();
      }

      if (audioCtxRef.current.state === 'suspended') {
        audioCtxRef.current.resume();
      }

      const ctx = audioCtxRef.current;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      let freq = 432;
      if (sound.id === 'sound-2') freq = 240;
      if (sound.id === 'sound-3') freq = 320;
      if (sound.id === 'sound-4') freq = 174;

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(volume, ctx.currentTime);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      oscRef.current = osc;
      gainRef.current = gain;
      setActiveSoundId(sound.id);
    } catch (e) {
      console.warn('Audio Context initialization error:', e);
    }
  };

  const handleToggleSound = (sound: BinauralSoundscape) => {
    if (activeSoundId === sound.id) {
      stopAudio();
    } else {
      playAudio(sound);
    }
  };

  useEffect(() => {
    if (gainRef.current && audioCtxRef.current) {
      gainRef.current.gain.setValueAtTime(volume, audioCtxRef.current.currentTime);
    }
  }, [volume]);

  useEffect(() => {
    return () => {
      stopAudio();
      if (audioCtxRef.current) {
        audioCtxRef.current.close();
      }
    };
  }, []);

  return (
    <div className="aura-glass p-6 sm:p-8 rounded-3xl border border-white/[0.08] shadow-2xl space-y-6 animate-fade-in">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/[0.06]">
        <div>
          <div className="flex items-center space-x-2.5">
            <div className="p-2.5 rounded-2xl bg-aura-teal/20 text-aura-teal border border-aura-teal/30 shadow-neon-teal">
              <Headphones className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-display font-bold text-lg text-white">
                Binaural Bio-Harmonizer & Focus Soundscape
              </h3>
              <p className="text-xs text-slate-400 font-mono mt-0.5">
                432Hz Isochronic Alpha Waves • Pink Noise Masking • Parasympathetic Calm
              </p>
            </div>
          </div>
        </div>

        {/* Volume Control */}
        <div className="flex items-center space-x-3 bg-slate-950/80 px-4 py-2 rounded-2xl border border-white/[0.06] self-start sm:self-auto font-mono text-xs">
          <Volume2 className="w-4 h-4 text-aura-teal" />
          <input
            type="range"
            min="0.01"
            max="0.5"
            step="0.01"
            value={volume}
            onChange={(e) => setVolume(Number(e.target.value))}
            className="w-24 h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-aura-teal"
          />
          <span className="text-slate-400">{Math.round(volume * 200)}%</span>
        </div>
      </div>

      {/* Sound Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {BINAURAL_SOUNDSCAPES.map((sound) => {
          const isPlaying = activeSoundId === sound.id;

          return (
            <div
              key={sound.id}
              className={`p-5 rounded-2xl border flex flex-col justify-between space-y-4 transition-all ${
                isPlaying 
                  ? 'bg-slate-900 border-aura-teal ring-2 ring-aura-teal/50 shadow-neon-teal' 
                  : 'bg-slate-950/80 border-white/[0.06] hover:border-white/20'
              }`}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className={`text-[9px] font-mono font-bold px-2 py-0.5 rounded-full border ${sound.colorClass}`}>
                    {sound.category}
                  </span>
                  {isPlaying && (
                    <span className="text-[10px] font-mono text-aura-teal font-bold flex items-center space-x-1">
                      <Radio className="w-3 h-3 animate-pulse" />
                      <span>Playing</span>
                    </span>
                  )}
                </div>

                <h4 className="text-sm font-bold text-white font-display">
                  {sound.name}
                </h4>
                <span className="text-[10px] font-mono text-slate-500 block">
                  {sound.frequencyHz}
                </span>

                <p className="text-[11px] text-slate-300 font-sans leading-relaxed">
                  {sound.description}
                </p>
              </div>

              <button
                onClick={() => handleToggleSound(sound)}
                className={`w-full flex items-center justify-center space-x-2 py-2 rounded-xl text-xs font-bold font-mono transition-all ${
                  isPlaying
                    ? 'bg-rose-500 text-white shadow-neon-rose'
                    : 'bg-slate-900 hover:bg-slate-800 border border-white/10 text-slate-200 hover:text-white'
                }`}
              >
                {isPlaying ? <Square className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current" />}
                <span>{isPlaying ? 'Pause Sound' : 'Play Soundscape'}</span>
              </button>
            </div>
          );
        })}
      </div>

    </div>
  );
};
