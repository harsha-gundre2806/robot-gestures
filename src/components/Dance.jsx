import React, { useState, useEffect } from 'react';

const Dance = () => {
  const [isDancing, setIsDancing] = useState(false);
  const [isBlinking, setIsBlinking] = useState(false);

  // Normal blink logic (disabled while dancing)
  useEffect(() => {
    if (isDancing) return;
    const blinkInterval = setInterval(() => {
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 150);
    }, 4000);
    return () => clearInterval(blinkInterval);
  }, [isDancing]);

  const triggerDancing = () => {
    if (isDancing) return;
    setIsDancing(true);
    setTimeout(() => setIsDancing(false), 10000); // Dance for 10 seconds
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#050505] text-white font-sans overflow-hidden">
      
      {/* Robot Head Container - Bounces and Tilts to the beat */}
      <div className={`w-80 h-80 bg-gradient-to-br transition-all duration-500 rounded-[64px] border-[6px] flex flex-col items-center justify-center relative 
        ${isDancing 
          ? 'from-zinc-800 to-fuchsia-950 border-fuchsia-500/50 animate-[dance-bounce_0.5s_infinite_alternate] shadow-[0_0_100px_rgba(217,70,239,0.3)]' 
          : 'from-zinc-800 to-zinc-950 border-zinc-700/50 shadow-[0_0_60px_rgba(0,0,0,0.8)]'
        }`}>
        
        {/* Eyebrows - Moving up and down playfully */}
        <div className="flex justify-between w-60 mb-2 px-4">
          <div className={`w-14 h-2.5 bg-cyan-300 rounded-full transition-all duration-300 ${
            isDancing ? 'animate-[eyebrow-dance_0.5s_infinite_alternate] opacity-100' : 'rotate-0 translate-y-0 opacity-60'
          }`}></div>
          <div className={`w-14 h-2.5 bg-cyan-300 rounded-full transition-all duration-300 ${
            isDancing ? 'animate-[eyebrow-dance_0.5s_infinite_alternate_0.25s] opacity-100' : 'rotate-0 translate-y-0 opacity-60'
          }`}></div>
        </div>

        {/* Eyes Container */}
        <div className="flex justify-between w-56 mb-6 relative">
          
          {/* Left Eye - Changes color and pulses */}
          <div className={`transition-all duration-300 ease-in-out relative flex items-center justify-center overflow-hidden ${
            isDancing 
              ? 'w-18 h-18 rounded-[100px] bg-fuchsia-400 shadow-[0_0_40px_rgba(217,70,239,0.8)] scale-110' 
              : isBlinking 
                ? 'w-16 h-1 rounded-[100px] translate-y-6 bg-cyan-400' 
                : 'w-16 h-16 rounded-[40px] translate-y-0 bg-cyan-400 shadow-[0_0_40px_rgba(34,211,238,0.6)]'
          }`}>
             {isDancing && <div className="absolute inset-0 bg-white/30 animate-ping"></div>}
          </div>

          {/* Right Eye */}
          <div className={`transition-all duration-300 ease-in-out relative flex items-center justify-center overflow-hidden ${
            isDancing 
              ? 'w-18 h-18 rounded-[100px] bg-fuchsia-400 shadow-[0_0_40px_rgba(217,70,239,0.8)] scale-110' 
              : isBlinking 
                ? 'w-16 h-1 rounded-[100px] translate-y-6 bg-cyan-400' 
                : 'w-16 h-16 rounded-[40px] translate-y-0 bg-cyan-400 shadow-[0_0_40px_rgba(34,211,238,0.6)]'
          }`}>
             {isDancing && <div className="absolute inset-0 bg-white/30 animate-ping"></div>}
          </div>
        </div>

        {/* MOUTH - Wide Joyful Grin */}
        <div className="relative h-12 flex items-center justify-center">
            <div className={`
              transition-all duration-300 ease-in-out
              ${isDancing 
                ? 'w-24 h-10 bg-fuchsia-400 rounded-b-[40px] rounded-t-[10px] translate-y-2 opacity-100 shadow-[0_0_30px_rgba(217,70,239,0.5)] animate-pulse' 
                : 'bg-cyan-400 w-12 h-4 rounded-t-[5px] rounded-b-[20px] translate-y-6 opacity-50 shadow-[0_0_30px_rgba(34,211,238,0.5)]'
              }
            `}></div>
        </div>

        {/* Glass Reflection */}
        <div className="absolute top-6 left-8 w-24 h-12 bg-white/5 rounded-full -rotate-12 blur-2xl pointer-events-none"></div>
      </div>

      {/* Control Button */}
      <button 
        onClick={triggerDancing}
        disabled={isDancing}
        className={`mt-16 px-14 py-4 rounded-[20px] font-black tracking-[0.3em] transition-all duration-500
          ${isDancing 
            ? 'bg-fuchsia-900 text-fuchsia-300 border border-fuchsia-500/50 cursor-not-allowed' 
            : 'bg-cyan-500 hover:bg-cyan-400 active:scale-95 text-zinc-950'
          }`}
      >
        {isDancing ? "PARTY_PROTOCOL_v1.0" : "DANCE MODE"}
      </button>

      {/* Custom Animations */}
      <style>{`
        @keyframes dance-bounce {
          0% { transform: translateY(0) rotate(-2deg); }
          100% { transform: translateY(-20px) rotate(2deg); }
        }
        @keyframes eyebrow-dance {
          0% { transform: translateY(0); }
          100% { transform: translateY(-15px); }
        }
      `}</style>
    </div>
  );
};

export default Dance;