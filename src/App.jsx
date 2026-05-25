import React, { useState, useEffect, useRef } from 'react';
import ClientNode from './components/ClientNode';
import ServerNode from './components/ServerNode';
import NetworkCanvas from './components/NetworkCanvas';
import { generateChaoticPath, generateChaoticHeartPath } from './utils/pathGenerators';

export default function App() {
  const [status, setStatus] = useState('idle'); 
  const [eyeOffset, setEyeOffset] = useState({ x: 0, y: 0 });
  
  // Dynamic layout state tracking
  const containerRef = useRef(null);
  const [dimensions, setDimensions] = useState({ width: 800, height: 500 });

  // Calculate dynamic node anchor positions based on the current window space
  const clientPos = { x: dimensions.width * 0.2, y: dimensions.height * 0.5 };
  const serverPos = { x: dimensions.width * 0.8, y: dimensions.height * 0.5 };
  const centerPos = { x: (clientPos.x + serverPos.x) / 2, y: (clientPos.y + serverPos.y) / 2 };

  const animationData = useRef({
    progress: 0,
    requestPath: [],
    responsePath: [],
  });

  // Automatically monitor and update canvas system boundaries on screen resize
  useEffect(() => {
    if (!containerRef.current) return;

    const resizeObserver = new ResizeObserver((entries) => {
      for (let entry of entries) {
        const { width, height } = entry.contentRect;
        setDimensions({ width, height });
      }
    });

    resizeObserver.observe(containerRef.current);
    return () => resizeObserver.disconnect();
  }, []);

  const handleStartRequest = () => {
    if (status !== 'idle') return;

    // Recalculates dynamically with absolute responsiveness on execution
    animationData.current.requestPath = generateChaoticPath(clientPos, serverPos);
    animationData.current.responsePath = generateChaoticHeartPath(clientPos, serverPos, centerPos);
    animationData.current.progress = 0;

    setStatus('sending');
  };

  useEffect(() => {
    if (status === 'sending') {
      setEyeOffset({ x: 7, y: -2 }); 
    } else if (status === 'returning') {
      setEyeOffset({ x: -7, y: 4 });  
    } else {
      setEyeOffset({ x: 0, y: 0 });   
    }
  }, [status]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-slate-950 text-white font-sans p-4 select-none w-full overflow-x-hidden">
      
      <div className="text-center mb-6 max-w-md px-2">
        <h1 className="text-2xl md:text-3xl font-extrabold flex items-center justify-center flex-wrap gap-2">
          <span className="bg-gradient-to-r from-cyan-400 to-rose-400 bg-clip-text text-transparent">
            Could this be us?
          </span>
          <span className="text-2xl md:text-3xl">🥰</span>
        </h1>
        <p className="text-xs md:text-sm text-slate-400 mt-2">
          What would your response be for me? 👀✨
        </p>
      </div>

      {/* RESPONSIVE CONTAINER CELL */}
      <div 
        ref={containerRef}
        className="relative w-full max-w-4xl h-[400px] md:h-[500px] bg-slate-900/40 rounded-2xl border border-slate-800/80 backdrop-blur-md shadow-2xl overflow-hidden"
      >
        <NetworkCanvas 
          status={status} 
          setStatus={setStatus} 
          animationData={animationData}
          dimensions={dimensions}
        />
        
        <ClientNode pos={clientPos} status={status} eyeOffset={eyeOffset} />
        
        <ServerNode pos={serverPos} status={status} eyeOffset={eyeOffset} />
      </div>

      <button
        onClick={handleStartRequest}
        disabled={status !== 'idle'}
        className={`mt-6 w-full max-w-xs md:max-w-sm px-6 py-3 rounded-xl font-bold tracking-wide shadow-md transition-all active:scale-95 duration-150 text-sm md:text-base ${
          status === 'idle'
            ? 'bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white cursor-pointer'
            : 'bg-slate-800 text-slate-500 cursor-not-allowed'
        }`}
      >
        {status === 'idle' && 'Fire Request Path'}
        {status === 'sending' && 'Syncing Request Packet...'}
        {status === 'processing' && 'Server Core Evaluating...'}
        {status === 'returning' && '💖 Building Heart Response 💖'}
        {status === 'completed' && '☺️ Connection Established! ☺️'}
      </button>
    </div>
  );
}