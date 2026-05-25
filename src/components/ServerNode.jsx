import React from 'react';

export default function ServerNode({ pos, status, eyeOffset }) {
  const isProcessing = status === 'processing';
  const isReturning = status === 'returning' || status === 'completed';

  return (
    <div 
      style={{ left: `${pos.x}px`, top: `${pos.y}px` }}
      className={`absolute transform -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center justify-between w-28 h-28 sm:w-36 sm:h-36 bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl shadow-lg border-2 transition-all duration-300 p-2 sm:p-3 ${
        isProcessing 
          ? 'border-amber-400 scale-105 sm:scale-110 shadow-amber-500/20' 
          : isReturning 
          ? 'border-rose-500/60 shadow-rose-500/10' 
          : 'border-slate-700'
      }`}
    >
      <span className={`text-[10px] sm:text-xs font-bold tracking-wider uppercase transition-colors ${
        isProcessing ? 'text-amber-400 animate-pulse' : 'text-slate-400'
      }`}>
        {isProcessing ? 'Processing' : 'Server'}
      </span>
      
      <div className="flex space-x-3 sm:space-x-5 bg-slate-950/80 p-2 sm:p-3 rounded-full border border-slate-700/50 my-auto">
        <div className="w-4 h-4 sm:w-5 sm:h-5 bg-white rounded-full relative flex items-center justify-center overflow-hidden">
          <div 
            style={{ transform: `translate(${-eyeOffset.x * 0.7}px, ${eyeOffset.y * 0.7}px)` }}
            className="w-2 sm:w-2.5 h-2 sm:h-2.5 bg-slate-950 rounded-full transition-transform duration-200 ease-out"
          />
        </div>
        <div className="w-4 h-4 sm:w-5 sm:h-5 bg-white rounded-full relative flex items-center justify-center overflow-hidden">
          <div 
            style={{ transform: `translate(${-eyeOffset.x * 0.7}px, ${eyeOffset.y * 0.7}px)` }}
            className="w-2 sm:w-2.5 h-2 sm:h-2.5 bg-slate-950 rounded-full transition-transform duration-200 ease-out"
          />
        </div>
      </div>

      <div className="text-[8px] sm:text-[10px] text-slate-500 font-mono mt-0.5">production-api</div>
    </div>
  );
}