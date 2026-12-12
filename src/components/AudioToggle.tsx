import React, { useEffect, useState } from 'react';
import { Volume2, VolumeX, Play, Pause, X } from 'lucide-react';
import { luxuryAudio } from '../lib/luxuryAudio';

const SESSION_DISMISSED_KEY = 'rw_audio_prompt_dismissed';

export const AudioToggle: React.FC = () => {
  const [active, setActive] = useState(false);
  const [muted, setMuted] = useState(() => luxuryAudio.isMuted());
  const [volume, setVolume] = useState(() => luxuryAudio.getVolume());
  const [promptDismissed, setPromptDismissed] = useState(() => {
    try {
      return sessionStorage.getItem(SESSION_DISMISSED_KEY) === 'true';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    return () => {
      luxuryAudio.stop();
    };
  }, []);

  const handleEnableSound = async () => {
    await luxuryAudio.start();
    setActive(true);
    setPromptDismissed(true);
    try {
      sessionStorage.setItem(SESSION_DISMISSED_KEY, 'true');
    } catch {
      // Ignore
    }
  };

  const handleDismissPrompt = () => {
    setPromptDismissed(true);
    try {
      sessionStorage.setItem(SESSION_DISMISSED_KEY, 'true');
    } catch {
      // Ignore
    }
  };

  const handleTogglePlay = async () => {
    if (active) {
      luxuryAudio.stop();
      setActive(false);
    } else {
      await luxuryAudio.start();
      setActive(true);
    }
  };

  const handleToggleMute = () => {
    const nextMuted = !muted;
    luxuryAudio.setMuted(nextMuted);
    setMuted(nextMuted);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nextVol = parseFloat(e.target.value);
    setVolume(nextVol);
    luxuryAudio.setVolume(nextVol);
    if (muted && nextVol > 0) {
      luxuryAudio.setMuted(false);
      setMuted(false);
    }
  };

  // Initial non-blocking invitation (respects browser autoplay rules)
  if (!active && !promptDismissed) {
    return (
      <div className="fixed bottom-7 left-7 z-50 flex items-center gap-2 border border-[#C9A45C]/45 bg-[#080706]/90 px-3.5 py-2 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.75)] sm:bottom-9 sm:left-9">
        <button
          type="button"
          onClick={handleEnableSound}
          className="flex cursor-pointer items-center gap-2 text-[10px] font-medium tracking-[0.22em] uppercase text-[#E2C27A] transition-opacity hover:opacity-85"
        >
          <Volume2 className="h-3.5 w-3.5 text-[#C9A45C]" />
          <span>Enable Sound</span>
        </button>
        <span className="h-3 w-[1px] bg-white/15" />
        <button
          type="button"
          onClick={handleDismissPrompt}
          aria-label="Browse silently"
          title="Browse silently"
          className="cursor-pointer text-white/45 transition-colors hover:text-white/85"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    );
  }

  return (
    <div
      aria-label="Audio Controls"
      className={`fixed bottom-7 left-7 z-50 flex items-center gap-3 border px-3.5 py-2 backdrop-blur-xl transition-all duration-500 sm:bottom-9 sm:left-9 ${
        active && !muted
          ? 'border-[#C9A45C]/55 bg-[#080706]/88 text-[#E2C27A] shadow-[0_0_24px_rgba(201,164,92,0.16)]'
          : 'border-white/15 bg-[#030303]/80 text-white/65'
      }`}
    >
      {/* Play / Pause (On / Off) */}
      <button
        type="button"
        onClick={handleTogglePlay}
        aria-label={active ? 'Stop soundscape' : 'Play soundscape'}
        title={active ? 'Pause Soundscape' : 'Play Soundscape'}
        className="flex cursor-pointer items-center gap-2 text-[10px] font-medium tracking-[0.2em] uppercase transition-colors hover:text-[#E2C27A]"
      >
        {active ? (
          <Pause className="h-3.5 w-3.5 text-[#E2C27A]" />
        ) : (
          <Play className="h-3.5 w-3.5 text-white/60" />
        )}
        <span className="hidden sm:inline">{active ? 'Sound On' : 'Sound Off'}</span>
      </button>

      {active && (
        <>
          <span className="h-3 w-[1px] bg-white/15" />

          {/* Mute / Unmute */}
          <button
            type="button"
            onClick={handleToggleMute}
            aria-label={muted ? 'Unmute audio' : 'Mute audio'}
            title={muted ? 'Unmute' : 'Mute'}
            className="cursor-pointer text-white/70 transition-colors hover:text-[#E2C27A]"
          >
            {muted ? (
              <VolumeX className="h-3.5 w-3.5 text-white/45" />
            ) : (
              <Volume2 className="h-3.5 w-3.5 text-[#E2C27A]" />
            )}
          </button>

          {/* Minimal Volume Slider */}
          <input
            type="range"
            min={0}
            max={1}
            step={0.02}
            value={muted ? 0 : volume}
            onChange={handleVolumeChange}
            aria-label="Audio volume"
            className="h-[2px] w-16 cursor-pointer appearance-none rounded-full bg-white/20 accent-[#C9A45C]"
          />

          {/* Subtle Equalizer Bars */}
          {!muted && (
            <span aria-hidden="true" className="hidden h-2.5 items-end gap-0.5 sm:flex">
              <span className="h-1.5 w-[1.5px] animate-pulse bg-[#E2C27A]" />
              <span className="h-2.5 w-[1.5px] animate-pulse bg-[#C9A45C] [animation-delay:150ms]" />
              <span className="h-1 w-[1.5px] animate-pulse bg-[#E2C27A] [animation-delay:300ms]" />
            </span>
          )}
        </>
      )}
    </div>
  );
};
