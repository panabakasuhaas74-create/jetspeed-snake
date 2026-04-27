import React from 'react';
import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';

export default function App() {
  return (
    <div className="flex h-screen w-full flex-col overflow-hidden bg-[#050505] text-[#e0e0e0] font-mono p-4 sm:p-6 space-y-4 sm:space-y-6">
      {/* Header */}
      <header className="flex justify-between items-center px-4 py-2 border-b border-white/10 shrink-0">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded bg-[#08D9D6] flex items-center justify-center">
            <div className="w-4 h-4 bg-black rotate-45"></div>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tighter uppercase text-[#08D9D6] drop-shadow-[0_0_5px_rgba(8,217,214,0.5)]">
            SynthSnake OS v1.0
          </h1>
        </div>
        <div className="hidden sm:flex space-x-6 text-xs uppercase tracking-widest opacity-60">
          <span>Latency: 14ms</span>
          <span>CPU: 12%</span>
          <span>Mem: 450MB</span>
        </div>
      </header>

      {/* Main Grid Content */}
      <main className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 overflow-hidden min-h-0">
        {/* Left Aside */}
        <aside className="hidden lg:flex col-span-3 space-y-4 flex-col overflow-hidden">
          <div className="glass p-4 rounded-xl border border-white/5 flex flex-col flex-1 overflow-hidden justify-center items-center">
            <div className="w-16 h-16 rounded-full border-2 border-dashed border-[#08D9D6]/30 flex items-center justify-center mb-2 animate-pulse">
              <div className="w-8 h-8 bg-[#08D9D6]/20 rounded-full"></div>
            </div>
            <div className="text-[10px] uppercase tracking-widest mt-2 opacity-60">Syncing with AI</div>
            <div className="text-[8px] opacity-30 mt-2">Neural Rhythm Core v4</div>
          </div>
          <div className="glass p-4 rounded-xl border border-white/5 h-32 flex flex-col">
            <div className="text-[10px] uppercase mb-2 opacity-50">Visualizer</div>
            <div className="flex items-end space-x-1 flex-1">
              {[40, 70, 100, 60, 40, 80].map((h, i) => (
                <div key={i} className="flex-1 bg-[#08D9D6] animate-pulse" style={{ height: `${h}%`, animationDelay: `${i * 150}ms` }} />
              ))}
            </div>
          </div>
        </aside>

        {/* Center Game Container */}
        <section className="col-span-1 lg:col-span-6 flex flex-col items-center justify-center space-y-4 overflow-y-auto overflow-x-hidden min-h-0">
          <SnakeGame />
          <div className="hidden sm:flex space-x-12 uppercase text-[10px] tracking-[0.2em] opacity-40">
            <span>Use Arrow Keys to Navigate</span>
            <span>Press Space to Pause/Start</span>
          </div>
        </section>

        {/* Right Aside */}
        <aside className="hidden lg:flex col-span-3 space-y-4 flex-col overflow-hidden">
          <div className="glass p-4 rounded-xl border border-white/5 flex-1">
            <h2 className="text-xs font-bold uppercase mb-4 opacity-40 tracking-widest">Session Stats</h2>
            <div className="space-y-6">
              <div>
                <div className="text-[10px] opacity-50 uppercase">Network Integrity</div>
                <div className="text-2xl font-bold text-[#39FF14] drop-shadow-[0_0_5px_rgba(57,255,20,0.5)]">SECURE</div>
              </div>
              <div>
                <div className="text-[10px] opacity-50 uppercase">Power Output</div>
                <div className="w-full bg-white/10 h-1 rounded-full mt-2">
                  <div className="bg-[#FF2E63] h-full w-2/3 shadow-[0_0_10px_#FF2E63]"></div>
                </div>
              </div>
              <div>
                <div className="text-[10px] opacity-50 uppercase">AI Synapse</div>
                <div className="text-xl text-[#08D9D6] drop-shadow-[0_0_5px_rgba(8,217,214,0.5)]">ACTIVE</div>
              </div>
            </div>
          </div>
        </aside>
      </main>

      {/* Footer / Music Player */}
      <footer className="shrink-0 w-full sm:h-24">
        <MusicPlayer />
      </footer>
    </div>
  );
}
