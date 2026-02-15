import React, { useState, useEffect } from 'react';

const Confused = () => {
  const [isConfused, setIsConfused] = useState(false);
  const [isBlinking, setIsBlinking] = useState(false);

  useEffect(() => {
    if (isConfused) return;
    const blinkInterval = setInterval(() => {
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 150);
    }, 4000);
    return () => clearInterval(blinkInterval);
  }, [isConfused]);

  const triggerConfused = () => {
    if (isConfused) return;
    setIsConfused(true);
    setTimeout(() => setIsConfused(false), 7000);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#050505] text-white font-sans overflow-hidden">
      
      {/* Robot Head Container - Gentle rocking motion */}
      <div className={`w-80 h-80 bg-gradient-to-br transition-all duration-1000 rounded-[64px] border-[6px] flex flex-col items-center justify-center relative 
        ${isConfused 
          ? 'from-zinc-800 to-zinc-900 border-yellow-400/40 animate-[rocking_3s_infinite_ease-in-out] shadow-[0_0_50px_rgba(234,179,8,0.2)]' 
          : 'from-zinc-800 to-zinc-950 border-zinc-700/50 shadow-[0_0_60px_rgba(0,0,0,0.8)]'
        }`}>
        
        {/* Eyebrows - Extremely tilted/asymmetrical for cuteness */}
        <div className="flex justify-between w-60 mb-2 px-4">
          <div className={`w-14 h-2.5 bg-cyan-300 rounded-full transition-all duration-700 ${
            isConfused ? '-translate-y-12 rotate-[-20deg] opacity-100' : 'rotate-0 translate-y-0 opacity-60'
          }`}></div>
          <div className={`w-14 h-2.5 bg-cyan-300 rounded-full transition-all duration-700 ${
            isConfused ? '-translate-y-4 rotate-[25deg] translate-x-2 opacity-100' : 'rotate-0 translate-y-0 opacity-60'
          }`}></div>
        </div>

        {/* Eyes Container */}
        <div className="flex justify-between w-56 mb-6 relative">
          
          {/* Left Eye - Orbiting Pupil */}
          <div className={`bg-cyan-400 transition-all duration-500 ease-in-out relative flex items-center justify-center overflow-hidden ${
            isConfused 
              ? 'w-20 h-20 rounded-[100px] shadow-[0_0_40px_rgba(34,211,238,0.4)]' 
              : isBlinking 
                ? 'w-16 h-1 rounded-[100px] translate-y-6' 
                : 'w-16 h-16 rounded-[40px] translate-y-0'
          }`}>
             {isConfused && (
               <div className="w-4 h-4 bg-zinc-900 rounded-full animate-[orbit_1.5s_linear_infinite]"></div>
             )}
          </div>

          {/* Right Eye - Orbiting Pupil (Offset) */}
          <div className={`bg-cyan-400 transition-all duration-500 ease-in-out relative flex items-center justify-center overflow-hidden ${
            isConfused 
              ? 'w-20 h-20 rounded-[100px] shadow-[0_0_40px_rgba(34,211,238,0.4)]' 
              : isBlinking 
                ? 'w-16 h-1 rounded-[100px] translate-y-6' 
                : 'w-16 h-16 rounded-[40px] translate-y-0'
          }`}>
             {isConfused && (
               <div className="w-4 h-4 bg-zinc-900 rounded-full animate-[orbit_1.5s_linear_infinite_reverse]"></div>
             )}
          </div>
        </div>

        {/* MOUTH - Tiny zigzag 'v' shape mouth */}
        <div className="relative h-12 flex items-center justify-center">
            <div className={`
              bg-cyan-400 transition-all duration-700 ease-in-out
              ${isConfused 
                ? 'w-6 h-6 rotate-45 translate-y-2 rounded-sm border-b-4 border-r-4 border-cyan-700 bg-transparent' 
                : 'w-12 h-4 rounded-t-[5px] rounded-b-[20px] translate-y-6 opacity-50 shadow-[0_0_30px_rgba(34,211,238,0.5)]'
              }
            `}></div>
        </div>

        {/* Glass Reflection */}
        <div className="absolute top-6 left-8 w-24 h-12 bg-white/5 rounded-full -rotate-12 blur-2xl pointer-events-none"></div>
      </div>

      {/* Control Button */}
      <button 
        onClick={triggerConfused}
        disabled={isConfused}
        className={`mt-16 px-14 py-4 rounded-[20px] font-black tracking-[0.3em] transition-all duration-500
          ${isConfused 
            ? 'bg-zinc-900 text-yellow-500 border border-yellow-900/20 cursor-wait' 
            : 'bg-cyan-500 hover:bg-cyan-400 active:scale-95 text-zinc-950 shadow-lg'
          }`}
      >
        {isConfused ? "SYSTEM_WHUT??" : "CONFUSE ME"}
      </button>

      <div className="mt-8 text-zinc-600 text-[10px] font-mono tracking-widest uppercase">
        {isConfused ? "Alert: Logic_Circuit_Tangled" : "Status: 100% Functional"}
      </div>

      <style>{`
        @keyframes rocking {
          0%, 100% { transform: rotate(-4deg); }
          50% { transform: rotate(4deg); }
        }
        @keyframes orbit {
          from { transform: rotate(0deg) translateX(25px) rotate(0deg); }
          to { transform: rotate(360deg) translateX(25px) rotate(-360deg); }
        }
      `}</style>
    </div>
  );
};

export default Confused;