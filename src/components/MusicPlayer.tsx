import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX, Disc3 } from 'lucide-react';
import { Track } from '../types';

interface MusicPlayerProps {
  tracks: Track[];
}

export default function MusicPlayer({ tracks }: MusicPlayerProps) {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  
  const audioRef = useRef<HTMLAudioElement>(null);
  const currentTrack = tracks[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => {
          console.error("Audio playback prevented:", e);
          setIsPlaying(false);
        });
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % tracks.length);
    // Auto-play if we skip
    setIsPlaying(true);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + tracks.length) % tracks.length);
    setIsPlaying(true);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      if (duration) {
        setProgress((current / duration) * 100);
      }
    }
  };

  const handleEnded = () => {
    nextTrack();
  };

  const handleProgressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseFloat(e.target.value);
    setProgress(value);
    if (audioRef.current && audioRef.current.duration) {
      audioRef.current.currentTime = (value / 100) * audioRef.current.duration;
    }
  };

  return (
    <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 shadow-2xl relative overflow-hidden flex flex-col gap-6">
      {/* Decorative neon background bleed */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-purple-600/10 blur-[60px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-32 h-32 bg-cyan-600/10 blur-[60px] pointer-events-none" />
      
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
      />

      <div className="flex items-start gap-4">
        {/* Album Art / Disk */}
        <div className={`relative w-20 h-20 shrink-0 rounded-lg bg-neutral-950 border border-neutral-700 flex items-center justify-center overflow-hidden shadow-[0_0_15px_rgba(0,0,0,0.5)]`}>
          <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-cyan-500/20" />
          <Disc3 
            size={40} 
            className={`text-neutral-300 relative z-10 transition-transform duration-700 ${isPlaying ? 'animate-[spin_4s_linear_infinite] text-purple-400 drop-shadow-[0_0_8px_rgba(168,85,247,0.8)]' : ''}`} 
          />
        </div>

        {/* Track Info */}
        <div className="flex-1 overflow-hidden">
          <p className="text-xs font-mono text-neutral-400 uppercase tracking-widest mb-1">Now Playing</p>
          <div className="relative group overflow-hidden">
             <h3 className="text-xl font-bold truncate text-neutral-100 mb-1 drop-shadow-[0_0_5px_rgba(255,255,255,0.3)]">
                {currentTrack.title}
             </h3>
          </div>
          <p className="text-sm font-mono text-purple-400 truncate drop-shadow-[0_0_5px_rgba(192,132,252,0.6)]">
            AI Gen // {currentTrack.artist}
          </p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="flex flex-col gap-2">
        <div className="relative w-full h-2 bg-neutral-950 rounded-full overflow-hidden">
          <div 
            className="absolute top-0 left-0 h-full bg-gradient-to-r from-cyan-400 to-purple-500 shadow-[0_0_10px_rgba(168,85,247,0.8)]"
            style={{ width: `${progress}%` }}
          />
          <input
            type="range"
            min="0"
            max="100"
            step="0.1"
            value={progress}
            onChange={handleProgressChange}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between">
        
        {/* Playback Actions */}
        <div className="flex items-center gap-4">
          <button 
            onClick={prevTrack} 
            className="p-2 text-neutral-400 hover:text-white transition-colors hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]"
          >
            <SkipBack size={24} />
          </button>
          
          <button 
            onClick={togglePlay} 
            className="w-14 h-14 flex items-center justify-center rounded-full bg-neutral-100 text-neutral-950 hover:scale-105 hover:bg-white transition-all transform shadow-[0_0_15px_rgba(255,255,255,0.2)] hover:shadow-[0_0_20px_rgba(255,255,255,0.4)]"
          >
            {isPlaying ? <Pause size={28} className="fill-current" /> : <Play size={28} className="fill-current ml-1" />}
          </button>
          
          <button 
            onClick={nextTrack} 
            className="p-2 text-neutral-400 hover:text-white transition-colors hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]"
          >
            <SkipForward size={24} />
          </button>
        </div>

        {/* Volume */}
        <div className="flex items-center gap-3 w-32 group">
          <button 
            onClick={() => setIsMuted(!isMuted)} 
            className="text-neutral-400 hover:text-white transition-colors"
          >
            {isMuted || volume === 0 ? <VolumeX size={18} /> : <Volume2 size={18} />}
          </button>
          <div className="relative flex-1 h-1.5 bg-neutral-950 rounded-full overflow-hidden">
            <div 
              className="absolute top-0 left-0 h-full bg-neutral-300 group-hover:bg-cyan-400 transition-colors"
              style={{ width: `${isMuted ? 0 : volume * 100}%` }}
            />
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={isMuted ? 0 : volume}
              onChange={(e) => {
                setVolume(parseFloat(e.target.value));
                if (parseFloat(e.target.value) > 0) setIsMuted(false);
              }}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
          </div>
        </div>
      </div>
      
    </div>
  );
}
