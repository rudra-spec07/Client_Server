import React from 'react';

export default function ClientNode({ pos, status, eyeOffset }) {
  // Triggers blushing ONLY when the line officially reaches home
  const isBlushing = status === 'completed';

  return (
    <div 
      style={{ left: `${pos.x}px`, top: `${pos.y}px` }}
      className="absolute transform -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center justify-between w-28 h-28 sm:w-36 sm:h-36 bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-cyan-500/40 rounded-2xl shadow-lg transition-all duration-300 hover:scale-105 p-2 sm:p-3"
    >
      <span className="text-[10px] sm:text-xs font-bold tracking-wider text-cyan-400 uppercase">Client</span>
      
      {/* Eye Layout Shell */}
      <div className="relative flex space-x-3 sm:space-x-5 bg-slate-950/80 p-2 sm:p-3 rounded-full border border-slate-700/50 my-auto">
        
        {/* LEFT CHEEK BLUSH */}
        <div 
          className={`absolute left-1 bottom-1 w-2 h-1.5 sm:w-3 sm:h-2 bg-rose-400 rounded-full blur-[2px] transition-all duration-300 ${
            isBlushing ? 'opacity-90 scale-110' : 'opacity-0 scale-75'
          }`}
        />

        {/* Left Pupil */}
        <div className="w-4 h-4 sm:w-5 sm:h-5 bg-white rounded-full relative flex items-center justify-center overflow-hidden z-10">
          <div 
            style={{ transform: `translate(${eyeOffset.x}px, ${eyeOffset.y}px)` }}
            className="w-2 sm:w-2.5 h-2 sm:h-2.5 bg-slate-950 rounded-full transition-transform duration-200 ease-out"
          />
        </div>

        {/* Right Pupil */}
        <div className="w-4 h-4 sm:w-5 sm:h-5 bg-white rounded-full relative flex items-center justify-center overflow-hidden z-10">
          <div 
            style={{ transform: `translate(${eyeOffset.x}px, ${eyeOffset.y}px)` }}
            className="w-2 sm:w-2.5 h-2 sm:h-2.5 bg-slate-950 rounded-full transition-transform duration-200 ease-out"
          />
        </div>

        {/* RIGHT CHEEK BLUSH */}
        <div 
          className={`absolute right-1 bottom-1 w-2 h-1.5 sm:w-3 sm:h-2 bg-rose-400 rounded-full blur-[2px] transition-all duration-300 ${
            isBlushing ? 'opacity-90 scale-110' : 'opacity-0 scale-75'
          }`}
        />
      </div>
      
      {/* Independent Emoji Space (Prevents layout shifting) */}
      <div className="h-4 sm:h-5 flex items-center justify-center overflow-visible">
        <span 
          className={`text-rose-400 text-xs sm:text-sm font-bold transition-all duration-500 transform ${
            isBlushing ? 'opacity-100 scale-110 translate-y-0' : 'opacity-0 scale-50 -translate-y-2 pointer-events-none'
          }`}
        >
          ☺️
        </span>
      </div>

      <div className="text-[8px] sm:text-[10px] text-slate-500 font-mono mt-0.5">localhost:5173</div>
    </div>
  );
}