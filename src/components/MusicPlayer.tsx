import React, { useState, useEffect, useRef } from 'react';
import { TRACKS } from '../data/tracks';

export const MusicPlayer: React.FC = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch((err) => {
          console.error("Audio play failed:", err);
          setIsPlaying(false);
        });
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(isNaN(p) ? 0 : p);
    }
  };

  const handleEnded = () => {
    handleNext();
  };

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <div className="w-full glass rounded-2xl sm:rounded-xl border border-white/10 flex flex-col sm:flex-row items-center px-4 sm:px-8 py-4 sm:py-0 space-y-4 sm:space-y-0 sm:space-x-8 sm:h-full">
      <audio ref={audioRef} src={currentTrack.url} onTimeUpdate={handleTimeUpdate} onEnded={handleEnded} />
      
      <div className="flex items-center space-x-4 w-full sm:w-1/4">
        <div className="w-12 h-12 bg-[#050505] rounded border border-[#08D9D6]/30 flex flex-shrink-0 items-center justify-center overflow-hidden relative">
           <img src={currentTrack.cover} className={`w-full h-full object-cover opacity-80 transition-transform duration-1000 ${isPlaying ? 'scale-110' : 'scale-100'}`} alt="cover" />
           <div className="absolute inset-0 bg-[#08D9D6]/20 mix-blend-overlay"></div>
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-sm font-bold truncate text-[#e0e0e0]">{currentTrack.title}</div>
          <div className="text-xs opacity-50 italic truncate">{isPlaying ? 'Now Playing...' : currentTrack.artist}</div>
        </div>
      </div>
      
      <div className="flex-1 flex flex-col items-center space-y-2 w-full">
        <div className="flex items-center space-x-8">
          <button onClick={handlePrev} className="opacity-40 hover:opacity-100 transition-opacity text-xl">⏮</button>
          <button 
            onClick={togglePlay}
            className="w-10 h-10 rounded-full bg-[#08D9D6] text-black flex items-center justify-center shadow-[0_0_10px_rgba(8,217,214,0.5)] hover:scale-105 transition-transform"
          >
            {isPlaying ? "⏸" : <span className="pl-1">▶</span>}
          </button>
          <button onClick={handleNext} className="opacity-40 hover:opacity-100 transition-opacity text-xl">⏭</button>
        </div>
        <div className="w-full max-w-md flex items-center space-x-3 text-[10px]">
          <span>{audioRef.current ? formatTime(audioRef.current.currentTime) : "0:00"}</span>
          <div className="flex-1 h-3 flex items-center relative cursor-pointer" onClick={(e) => {
             const rect = e.currentTarget.getBoundingClientRect();
             const pos = (e.clientX - rect.left) / rect.width;
             if(audioRef.current) audioRef.current.currentTime = pos * audioRef.current.duration;
          }}>
            <div className="absolute inset-0 h-1 my-auto bg-white/10 rounded-full overflow-hidden">
              <div className="h-full bg-[#08D9D6] transition-all duration-100 w-full transform origin-left" style={{ transform: `scaleX(${progress / 100})` }}></div>
            </div>
          </div>
          <span>{audioRef.current && !isNaN(audioRef.current.duration) ? formatTime(audioRef.current.duration) : "0:00"}</span>
        </div>
      </div>

      <div className="w-full sm:w-1/4 flex justify-center sm:justify-end items-center space-x-4">
        <button onClick={toggleMute} className="text-[10px] opacity-40 hover:opacity-100 transition-opacity">
           {isMuted ? 'MUTE' : 'VOL'}
        </button>
        <div className="w-24 h-1 bg-white/10 rounded-full overflow-hidden">
           <div className={`h-full bg-white/60 transition-all ${isMuted ? 'w-0' : 'w-4/5'}`}></div>
        </div>
      </div>
    </div>
  );
};

function formatTime(seconds: number): string {
  if (!seconds) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}
