import React, { useEffect, useRef } from 'react';

export default function NetworkCanvas({ status, setStatus, animationData, dimensions }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const data = animationData.current;

      // Handle cases where resize clears paths unexpectedly mid-animation
      if (!data.requestPath.length || !data.responsePath.length) return;

      // Draw client request lines
      if (status === 'sending' || status === 'processing' || status === 'returning' || status === 'completed') {
        ctx.beginPath();
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.65)'; 
        ctx.lineWidth = 3;
        ctx.lineJoin = 'round';
        
        const maxIdx = status === 'sending' 
          ? Math.floor(data.progress * data.requestPath.length)
          : data.requestPath.length;

        for (let i = 0; i < maxIdx; i++) {
          const pt = data.requestPath[i];
          if (pt) {
            if (i === 0) ctx.moveTo(pt.x, pt.y);
            else ctx.lineTo(pt.x, pt.y);
          }
        }
        ctx.stroke();

        if (status === 'sending' && maxIdx > 0) {
          const head = data.requestPath[maxIdx - 1];
          if (head) {
            ctx.beginPath();
            ctx.arc(head.x, head.y, 6, 0, Math.PI * 2);
            ctx.fillStyle = '#ffffff';
            ctx.shadowBlur = 15;
            ctx.shadowColor = '#0ea5e9';
            ctx.fill();
            ctx.shadowBlur = 0; 
          }
        }
      }

      // Draw server heart response lines
      if (status === 'returning' || status === 'completed') {
        ctx.beginPath();
        ctx.strokeStyle = 'rgba(244, 63, 94, 0.85)'; 
        ctx.lineWidth = 4;
        ctx.lineJoin = 'round';

        const maxIdx = status === 'returning'
          ? Math.floor(data.progress * data.responsePath.length)
          : data.responsePath.length;

        for (let i = 0; i < maxIdx; i++) {
          const pt = data.responsePath[i];
          if (pt) {
            if (i === 0) ctx.moveTo(pt.x, pt.y);
            else ctx.lineTo(pt.x, pt.y);
          }
        }
        ctx.stroke();

        if (status === 'returning' && maxIdx > 0) {
          const head = data.responsePath[maxIdx - 1];
          if (head) {
            ctx.beginPath();
            ctx.arc(head.x, head.y, 7, 0, Math.PI * 2);
            ctx.fillStyle = '#ffe4e6';
            ctx.shadowBlur = 20;
            ctx.shadowColor = '#f43f5e';
            ctx.fill();
            ctx.shadowBlur = 0;
          }
        }
      }

      // --- ENGINE CYCLE RUNTIME STATE MODIFIERS ---
      if (status === 'sending') {
        data.progress += 0.005; 
        if (data.progress >= 1) {
          data.progress = 0;
          setStatus('processing');
        }
      } else if (status === 'processing') {
        data.progress += 0.015; 
        if (data.progress >= 1) {
          data.progress = 0;
          setStatus('returning');
        }
      } else if (status === 'returning') {
        data.progress += 0.0025; 
        if (data.progress >= 1) {
          data.progress = 0;
          setStatus('completed'); 
          setTimeout(() => setStatus('idle'), 4000); 
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animationFrameId);
  }, [status, setStatus, animationData, dimensions]);

  return (
    <canvas 
      ref={canvasRef} 
      width={dimensions.width} 
      height={dimensions.height} 
      className="absolute top-0 left-0 pointer-events-none z-10"
    />
  );
}