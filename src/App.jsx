import React, { useState, useEffect, useRef } from 'react';
import ClientNode from './components/ClientNode';
import ServerNode from './components/ServerNode';
import NetworkCanvas from './components/NetworkCanvas';
import { generateChaoticPath, generateChaoticHeartPath } from './utils/pathGenerators';

export default function App() {
  const [status, setStatus] = useState('idle'); 
  const [eyeOffset, setEyeOffset] = useState({ x: 0, y: 0 });

  const clientPos = { x: 150, y: 250 };
  const serverPos = { x: 650, y: 250 };
  const centerPos = { x: (clientPos.x + serverPos.x) / 2, y: (clientPos.y + serverPos.y) / 2 };

  const animationData = useRef({
    progress: 0,
    requestPath: [],
    responsePath: [],
  });

  const handleStartRequest = () => {
    if (status !== 'idle') return;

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
    <div className="flex flex-col items-center justify-center min-h-screen bg-slate-950 text-white font-sans p-4 select-none">
      
      {/* FIXED TEXT CONTAINER HEADER */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-extrabold flex items-center justify-center">
          <span className="bg-gradient-to-r from-cyan-400 to-rose-400 bg-clip-text text-transparent">
            Could this be us?
          </span>
          {/* Maintained outside clipping tags so native Windows colors show */}
          <span className="ml-2 text-3xl">🥰</span>
        </h1>
        <p className="text-sm text-slate-400 mt-2">
          What would your response be for me? 👀✨
        </p>
      </div>

      {/* Main Viewport Container */}
      <div className="relative w-[800px] h-[500px] bg-slate-900/40 rounded-2xl border border-slate-800 backdrop-blur-md shadow-2xl">
        <NetworkCanvas 
          status={status} 
          setStatus={setStatus} 
          animationData={animationData} 
        />
        
        <ClientNode pos={clientPos} status={status} eyeOffset={eyeOffset} />
        
        <ServerNode pos={serverPos} status={status} eyeOffset={eyeOffset} />
      </div>

      {/* Control Triggers */}
      <button
        onClick={handleStartRequest}
        disabled={status !== 'idle'}
        className={`mt-8 px-8 py-3.5 rounded-xl font-bold tracking-wide shadow-md transition-all active:scale-95 duration-150 ${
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