import React, { useState, useEffect, useRef } from 'react';

interface SoundscapeAudioPlayerProps {
  category: string;
  destinationName: string;
  crowdLevel: 'low' | 'moderate' | 'high';
}

export const SoundscapeAudioPlayer: React.FC<SoundscapeAudioPlayerProps> = ({
  category,
  destinationName,
  crowdLevel
}) => {
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [volume, setVolume] = useState<number>(0.5);
  const [selectedSoundscape, setSelectedSoundscape] = useState<string>('auto');
  const audioCtxRef = useRef<AudioContext | null>(null);
  const soundNodesRef = useRef<{
    oscillators?: OscillatorNode[];
    gainNodes?: GainNode[];
    intervalId?: any;
  }>({});

  // Determine theme based on category
  const soundscapeType = useMemoTheme(category, selectedSoundscape);

  function useMemoTheme(cat: string, override: string) {
    if (override !== 'auto') return override;
    const c = (cat || '').toLowerCase();
    if (c.includes('beach') || c.includes('coast') || c.includes('sea')) return 'ocean';
    if (c.includes('temple') || c.includes('spiritual') || c.includes('ghat')) return 'temple';
    if (c.includes('hill') || c.includes('mountain') || c.includes('trek')) return 'mountain';
    if (c.includes('forest') || c.includes('nature') || c.includes('waterfall') || c.includes('valley')) return 'forest';
    return 'ambient';
  }

  // Synthesize procedural soundscape using Web Audio API
  const startProceduralAudio = () => {
    try {
      const AudioCtxClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtxClass) return;

      const ctx = new AudioCtxClass();
      audioCtxRef.current = ctx;

      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(volume * 0.3, ctx.currentTime);
      masterGain.connect(ctx.destination);

      const oscillators: OscillatorNode[] = [];
      const gainNodes: GainNode[] = [masterGain];

      if (soundscapeType === 'ocean') {
        // Ocean pink noise simulation with lowpass filter sweep
        const bufferSize = ctx.sampleRate * 2;
        const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const output = noiseBuffer.getChannelData(0);
        let b0 = 0, b1 = 0, b2 = 0;
        for (let i = 0; i < bufferSize; i++) {
          const white = Math.random() * 2 - 1;
          b0 = 0.99 * b0 + white * 0.05;
          b1 = 0.95 * b1 + white * 0.05;
          b2 = 0.85 * b2 + white * 0.05;
          output[i] = (b0 + b1 + b2) * 0.2;
        }

        const whiteNoise = ctx.createBufferSource();
        whiteNoise.buffer = noiseBuffer;
        whiteNoise.loop = true;

        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(250, ctx.currentTime);

        // LFO to simulate ocean waves in and out
        const lfo = ctx.createOscillator();
        lfo.frequency.setValueAtTime(0.12, ctx.currentTime); // Wave period ~8s
        const lfoGain = ctx.createGain();
        lfoGain.gain.setValueAtTime(200, ctx.currentTime);

        lfo.connect(lfoGain);
        lfoGain.connect(filter.frequency);

        whiteNoise.connect(filter);
        filter.connect(masterGain);

        whiteNoise.start();
        lfo.start();
        oscillators.push(lfo);
      } else if (soundscapeType === 'temple') {
        // Warm drone oscillator
        const drone = ctx.createOscillator();
        drone.type = 'sine';
        drone.frequency.setValueAtTime(108, ctx.currentTime); // Om resonant 108Hz harmonic

        const droneGain = ctx.createGain();
        droneGain.gain.setValueAtTime(0.15, ctx.currentTime);
        drone.connect(droneGain);
        droneGain.connect(masterGain);
        drone.start();
        oscillators.push(drone);

        // Procedural chime / Tibetan singing bell every 4.5 seconds
        const chimeInterval = setInterval(() => {
          if (!audioCtxRef.current || audioCtxRef.current.state === 'closed') return;
          const chimeCtx = audioCtxRef.current;
          const bell = chimeCtx.createOscillator();
          const bellGain = chimeCtx.createGain();

          const freqs = [528, 639, 852, 432];
          const chosenFreq = freqs[Math.floor(Math.random() * freqs.length)];

          bell.type = 'sine';
          bell.frequency.setValueAtTime(chosenFreq, chimeCtx.currentTime);

          bellGain.gain.setValueAtTime(0.2, chimeCtx.currentTime);
          bellGain.gain.exponentialRampToValueAtTime(0.0001, chimeCtx.currentTime + 3.5);

          bell.connect(bellGain);
          bellGain.connect(masterGain);

          bell.start();
          bell.stop(chimeCtx.currentTime + 3.5);
        }, 4500);

        soundNodesRef.current.intervalId = chimeInterval;
      } else if (soundscapeType === 'mountain' || soundscapeType === 'forest') {
        // High soft mountain wind breeze
        const windOsc = ctx.createOscillator();
        windOsc.type = 'triangle';
        windOsc.frequency.setValueAtTime(80, ctx.currentTime);

        const windGain = ctx.createGain();
        windGain.gain.setValueAtTime(0.08, ctx.currentTime);

        const filter = ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(320, ctx.currentTime);
        filter.Q.setValueAtTime(3, ctx.currentTime);

        windOsc.connect(filter);
        filter.connect(windGain);
        windGain.connect(masterGain);
        windOsc.start();
        oscillators.push(windOsc);

        // Birds chirping occasional melody in forest mode
        if (soundscapeType === 'forest') {
          const birdInterval = setInterval(() => {
            if (!audioCtxRef.current || audioCtxRef.current.state === 'closed') return;
            const bCtx = audioCtxRef.current;
            const chirp = bCtx.createOscillator();
            const chirpGain = bCtx.createGain();

            chirp.type = 'sine';
            const baseFreq = 2400 + Math.random() * 800;
            chirp.frequency.setValueAtTime(baseFreq, bCtx.currentTime);
            chirp.frequency.linearRampToValueAtTime(baseFreq + 600, bCtx.currentTime + 0.08);
            chirp.frequency.linearRampToValueAtTime(baseFreq - 200, bCtx.currentTime + 0.16);

            chirpGain.gain.setValueAtTime(0.04, bCtx.currentTime);
            chirpGain.gain.exponentialRampToValueAtTime(0.0001, bCtx.currentTime + 0.2);

            chirp.connect(chirpGain);
            chirpGain.connect(masterGain);

            chirp.start();
            chirp.stop(bCtx.currentTime + 0.22);
          }, 3200);

          soundNodesRef.current.intervalId = birdInterval;
        }
      } else {
        // Ambient calm drone
        const drone = ctx.createOscillator();
        drone.type = 'sine';
        drone.frequency.setValueAtTime(144, ctx.currentTime);

        const droneGain = ctx.createGain();
        droneGain.gain.setValueAtTime(0.1, ctx.currentTime);
        drone.connect(droneGain);
        droneGain.connect(masterGain);
        drone.start();
        oscillators.push(drone);
      }

      soundNodesRef.current = {
        ...soundNodesRef.current,
        oscillators,
        gainNodes
      };

      setIsPlaying(true);
    } catch (err) {
      console.warn('Procedural Web Audio failed or blocked by policy', err);
    }
  };

  const stopProceduralAudio = () => {
    try {
      if (soundNodesRef.current.intervalId) {
        clearInterval(soundNodesRef.current.intervalId);
      }
      if (soundNodesRef.current.oscillators) {
        soundNodesRef.current.oscillators.forEach(osc => {
          try {
            osc.stop();
            osc.disconnect();
          } catch (e) {}
        });
      }
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        audioCtxRef.current.close();
      }
    } catch (e) {}

    audioCtxRef.current = null;
    soundNodesRef.current = {};
    setIsPlaying(false);
  };

  useEffect(() => {
    return () => {
      stopProceduralAudio();
    };
  }, []);

  const togglePlayback = () => {
    if (isPlaying) {
      stopProceduralAudio();
    } else {
      startProceduralAudio();
    }
  };

  const getThemeMeta = () => {
    switch (soundscapeType) {
      case 'ocean':
        return { icon: '🌊', label: 'Calm Coastal Waves', desc: 'Gentle rhythmic tide & sea breeze' };
      case 'temple':
        return { icon: '🔔', label: 'Sacred Chants & Temple Bells', desc: '108Hz Om resonant chime aura' };
      case 'mountain':
        return { icon: '⛰️', label: 'High Altitude Mountain Wind', desc: 'Crisp valley breeze & quiet echoes' };
      case 'forest':
        return { icon: '🌲', label: 'Pine Forest & Birdsong', desc: 'Rustling leaves & melodious forest birds' };
      default:
        return { icon: '✨', label: 'Serene Sanctuary Atmosphere', desc: 'Deep mindful ambient soundscape' };
    }
  };

  const themeMeta = getThemeMeta();

  return (
    <div className="bg-gradient-to-br from-slate-900/95 to-slate-950/90 border border-teal-500/30 rounded-3xl p-5 shadow-2xl relative overflow-hidden backdrop-blur-md">
      {/* Background ambient glow */}
      <div className="absolute -top-12 -right-12 w-36 h-36 bg-teal-500/10 rounded-full blur-2xl pointer-events-none" />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10">
        <div className="flex items-center gap-3.5">
          <button
            onClick={togglePlayback}
            className={`w-12 h-12 rounded-2xl flex items-center justify-center text-xl transition-all cursor-pointer shadow-lg ${
              isPlaying
                ? 'bg-teal-500 text-slate-950 shadow-teal-500/40 animate-pulse scale-105'
                : 'bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            {isPlaying ? '⏸' : '▶'}
          </button>

          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-white flex items-center gap-1.5">
                <span>{themeMeta.icon}</span>
                <span>{themeMeta.label}</span>
              </span>
              {isPlaying && (
                <span className="px-2 py-0.5 rounded-full bg-teal-500/20 border border-teal-500/40 text-teal-300 text-[10px] font-bold animate-pulse">
                  LIVE AUDIO VIBE
                </span>
              )}
            </div>
            <p className="text-xs text-slate-400 mt-0.5">{themeMeta.desc}</p>
          </div>
        </div>

        {/* Soundscape Type Switcher */}
        <div className="flex items-center gap-1.5 bg-black/40 p-1 rounded-xl border border-white/10">
          {[
            { id: 'auto', icon: '⚡', label: 'Auto' },
            { id: 'temple', icon: '🔔', label: 'Temple' },
            { id: 'ocean', icon: '🌊', label: 'Beach' },
            { id: 'mountain', icon: '⛰️', label: 'Hills' },
            { id: 'forest', icon: '🌲', label: 'Forest' }
          ].map(s => (
            <button
              key={s.id}
              onClick={() => {
                const wasPlaying = isPlaying;
                if (wasPlaying) stopProceduralAudio();
                setSelectedSoundscape(s.id);
                if (wasPlaying) {
                  setTimeout(() => startProceduralAudio(), 100);
                }
              }}
              className={`px-2.5 py-1 rounded-lg text-[10px] font-bold transition-all cursor-pointer ${
                selectedSoundscape === s.id
                  ? 'bg-teal-500 text-slate-950'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {s.icon} {s.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
