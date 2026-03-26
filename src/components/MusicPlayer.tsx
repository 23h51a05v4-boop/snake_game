import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2 } from 'lucide-react';

const TRACKS = [
  { id: '0x01', title: 'SYS.DRONE_01', url: 'https://actions.google.com/sounds/v1/science_fiction/sci_fi_drone.ogg' },
  { id: '0x02', title: 'BIO.MECH_02', url: 'https://actions.google.com/sounds/v1/science_fiction/alien_breath.ogg' },
  { id: '0x03', title: 'ENG.CORE_03', url: 'https://actions.google.com/sounds/v1/science_fiction/space_engine_low.ogg' }
];

export default function MusicPlayer() {
  const [currentTrack, setCurrentTrack] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const nextTrack = () => {
    setCurrentTrack((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const prevTrack = () => {
    setCurrentTrack((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  useEffect(() => {
    if (isPlaying && audioRef.current) {
      audioRef.current.play().catch(() => setIsPlaying(false));
    }
  }, [currentTrack]);

  return (
    <div className="border-2 border-cyan p-4 bg-black/90 shadow-[0_0_15px_#00FFFF] w-full max-w-sm">
      <div className="text-xs text-magenta mb-2 flex justify-between">
        <span>AUDIO_SUBSYSTEM</span>
        <span className={isPlaying ? "animate-pulse" : ""}>{isPlaying ? 'ACTIVE' : 'IDLE'}</span>
      </div>

      <div className="border border-magenta p-2 mb-4 bg-black relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,#FF00FF_2px,#FF00FF_4px)] pointer-events-none"></div>
        <div className="text-cyan text-sm truncate glitch relative z-10" data-text={TRACKS[currentTrack].title}>
          {TRACKS[currentTrack].title}
        </div>
        <div className="text-[8px] text-gray-500 mt-1 relative z-10">AI_GEN_SEQ // {TRACKS[currentTrack].id}</div>
      </div>

      <div className="flex items-center justify-between mb-4">
        <button onClick={prevTrack} className="text-cyan hover:text-magenta transition-colors cursor-pointer">
          <SkipBack size={20} />
        </button>
        <button onClick={togglePlay} className="text-cyan hover:text-magenta transition-colors border border-cyan hover:border-magenta p-2 cursor-pointer">
          {isPlaying ? <Pause size={24} /> : <Play size={24} />}
        </button>
        <button onClick={nextTrack} className="text-cyan hover:text-magenta transition-colors cursor-pointer">
          <SkipForward size={20} />
        </button>
      </div>

      <div className="flex items-center gap-2 text-cyan">
        <Volume2 size={16} />
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={volume}
          onChange={(e) => setVolume(parseFloat(e.target.value))}
          className="w-full accent-magenta h-1 bg-gray-800 appearance-none cursor-pointer"
        />
      </div>

      <audio
        ref={audioRef}
        src={TRACKS[currentTrack].url}
        onEnded={nextTrack}
        loop={false}
      />
    </div>
  );
}
