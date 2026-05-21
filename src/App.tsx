import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { Track } from './types';

const DEMO_TRACKS: Track[] = [
  { 
    id: 't1', 
    title: 'Neon Drive', 
    artist: 'SoundHelix Alpha', 
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' 
  },
  { 
    id: 't2', 
    title: 'Cybernetic Pulse', 
    artist: 'SoundHelix Beta', 
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3' 
  },
  { 
    id: 't3', 
    title: 'Synthesizer Dream', 
    artist: 'SoundHelix Gamma', 
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3' 
  }
];

export default function App() {
  return (
    <div className="min-h-screen bg-neutral-950 font-sans flex flex-col items-center justify-center p-4 relative overflow-hidden">
      
      {/* Background ambient lighting */}
      <div className="absolute top-[20%] left-[20%] w-[40rem] h-[40rem] bg-cyan-900/10 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[20%] right-[20%] w-[40rem] h-[40rem] bg-purple-900/10 blur-[100px] rounded-full pointer-events-none" />

      {/* Grid pattern overlay */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage: 'linear-gradient(to right, #171717 1px, transparent 1px), linear-gradient(to bottom, #171717 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />
      
      {/* Header */}
      <header className="mb-8 text-center relative z-10">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tighter mb-2">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-500 drop-shadow-[0_0_10px_rgba(34,211,238,0.5)]">
            NEON SNAKE
          </span>
          <span className="text-neutral-100 uppercase text-3xl md:text-4xl ml-3 tracking-widest font-mono font-light">
            & Beats
          </span>
        </h1>
        <p className="text-neutral-500 font-mono text-sm tracking-widest uppercase">
          A/V Interactive Experiential Terminal
        </p>
      </header>

      {/* Main Content Layout */}
      <div className="flex flex-col xl:flex-row gap-8 items-center xl:items-stretch justify-center relative z-10 w-full max-w-6xl">
        
        {/* Game Panel */}
        <main className="flex-1 flex justify-center w-full max-w-[500px]">
          <div className="w-full">
             <SnakeGame />
          </div>
        </main>
        
        {/* Side Panel: Music Player & Stats */}
        <aside className="w-full max-w-[500px] xl:max-w-md flex flex-col justify-center gap-6">
          <MusicPlayer tracks={DEMO_TRACKS} />
          
          <div className="bg-neutral-900/50 backdrop-blur-md border border-neutral-800/80 rounded-2xl p-6 shadow-xl">
             <h2 className="text-neutral-400 text-xs font-mono uppercase tracking-widest mb-4">Terminal Status</h2>
             <div className="space-y-4 font-mono text-sm">
               <div className="flex justify-between items-center bg-neutral-950/50 p-3 rounded-lg border border-neutral-800/50">
                 <span className="text-neutral-500">System</span>
                 <span className="text-green-400 drop-shadow-[0_0_5px_rgba(74,222,128,0.6)]">ONLINE</span>
               </div>
               <div className="flex justify-between items-center bg-neutral-950/50 p-3 rounded-lg border border-neutral-800/50">
                 <span className="text-neutral-500">Audio Core</span>
                 <span className="text-purple-400 drop-shadow-[0_0_5px_rgba(192,132,252,0.6)]">SYNCED</span>
               </div>
               <div className="flex justify-between items-center bg-neutral-950/50 p-3 rounded-lg border border-neutral-800/50">
                 <span className="text-neutral-500">Graphics</span>
                 <span className="text-cyan-400 drop-shadow-[0_0_5px_rgba(34,211,238,0.6)]">STABLE</span>
               </div>
             </div>
          </div>
        </aside>

      </div>
    </div>
  );
}
