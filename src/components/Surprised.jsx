import React, { useState, useEffect } from 'react';

const Surprised = () => {
  const [isSurprised, setIsSurprised] = useState(false);
  const [isBlinking, setIsBlinking] = useState(false);

  // Random blink effect
  useEffect(() => {
    if (isSurprised) return;
    const blinkInterval = setInterval(() => {
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 150);
    }, 4000);
    return () => clearInterval(blinkInterval);
  }, [isSurprised]);

  const triggerSurprised = () => {
    if (isSurprised) return;
    setIsSurprised(true);
    setTimeout(() => setIsSurprised(false), 6000);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#050505] text-white font-sans overflow-hidden">
      
      {/* Robot Head Container */}
      <div className={`w-80 h-80 bg-gradient-to-br transition-all duration-700 rounded-[64px] border-[6px] flex flex-col items-center justify-center relative 
        ${isSurprised 
          ? 'from-zinc-800 to-zinc-900 border-cyan-400/50 scale-105 shadow-[0_0_80px_rgba(34,211,238,0.2)]' 
          : 'from-zinc-800 to-zinc-950 border-zinc-700/50 shadow-[0_0_60px_rgba(0,0,0,0.8)]'
        }`}>
        
        {/* Eyebrows */}
        <div className="flex justify-between w-60 mb-2 px-4">
          <div className={`w-14 h-2.5 bg-cyan-300 rounded-full transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
            isSurprised ? '-rotate-12 -translate-y-12 translate-x-1 opacity-100 shadow-[0_0_15px_rgba(165,243,252,0.5)]' : 'rotate-0 translate-y-0 opacity-60'
          }`}></div>
          <div className={`w-14 h-2.5 bg-cyan-300 rounded-full transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
            isSurprised ? 'rotate-12 -translate-y-12 -translate-x-1 opacity-100 shadow-[0_0_15px_rgba(165,243,252,0.5)]' : 'rotate-0 translate-y-0 opacity-60'
          }`}></div>
        </div>

        {/* Eyes Container */}
        <div className="flex justify-between w-56 mb-6 relative">
          
          {/* Left Eye - Fixed morphing glitch */}
          <div className={`bg-cyan-400 transition-all duration-500 ease-[cubic-bezier(0.175,0.885,0.32,1.275)] relative overflow-hidden flex items-center justify-center ${
            isSurprised 
              ? 'w-20 h-20 rounded-[100px] scale-110 shadow-[0_0_50px_rgba(34,211,238,0.7)]' 
              : isBlinking 
                ? 'w-16 h-1 rounded-[100px] translate-y-6 shadow-none' 
                : 'w-16 h-16 rounded-[40px] translate-y-0 shadow-[0_0_40px_rgba(34,211,238,0.6)]'
          }`}>
             <div className={`w-8 h-8 bg-white/20 rounded-full transition-opacity duration-300 ${isSurprised ? 'opacity-100 animate-ping' : 'opacity-0'}`}></div>
          </div>

          {/* Right Eye - Fixed morphing glitch */}
          <div className={`bg-cyan-400 transition-all duration-500 ease-[cubic-bezier(0.175,0.885,0.32,1.275)] relative overflow-hidden flex items-center justify-center ${
            isSurprised 
              ? 'w-20 h-20 rounded-[100px] scale-110 shadow-[0_0_50px_rgba(34,211,238,0.7)]' 
              : isBlinking 
                ? 'w-16 h-1 rounded-[100px] translate-y-6 shadow-none' 
                : 'w-16 h-16 rounded-[40px] translate-y-0 shadow-[0_0_40px_rgba(34,211,238,0.6)]'
          }`}>
             <div className={`w-8 h-8 bg-white/20 rounded-full transition-opacity duration-300 ${isSurprised ? 'opacity-100 animate-ping' : 'opacity-0'}`}></div>
          </div>
        </div>

        {/* MOUTH - Fixed morphing glitch */}
        <div className="relative h-12 flex items-center justify-center">
            <div className={`
              bg-cyan-400 shadow-[0_0_30px_rgba(34,211,238,0.5)]
              transition-all duration-500 ease-[cubic-bezier(0.175,0.885,0.32,1.275)]
              ${isSurprised 
                ? 'w-12 h-14 rounded-[100px] translate-y-2 opacity-100' 
                : 'w-12 h-4 rounded-t-[5px] rounded-b-[20px] translate-y-6 opacity-50'
              }
            `}></div>
        </div>

        {/* Glass Reflection */}
        <div className="absolute top-6 left-8 w-24 h-12 bg-white/5 rounded-full -rotate-12 blur-2xl pointer-events-none"></div>
      </div>

      {/* Control Button */}
      <button 
        onClick={triggerSurprised}
        disabled={isSurprised}
        className={`mt-16 px-14 py-4 rounded-[20px] font-black tracking-[0.3em] transition-all duration-500
          ${isSurprised 
            ? 'bg-zinc-900 text-cyan-400 border border-zinc-800 cursor-not-allowed opacity-50 scale-95' 
            : 'bg-cyan-500 hover:bg-cyan-400 hover:shadow-[0_0_50px_rgba(34,211,238,0.4)] active:scale-95 text-zinc-950'
          }`}
      >
        {isSurprised ? "UNEXPECTED_DATA" : "SHOCK SYSTEM"}
      </button>

      <div className="mt-8 text-zinc-600 text-[10px] font-mono tracking-widest uppercase">
        {isSurprised ? "Alert: Visual_Anomalies_Detected" : "Status: Subtle_Joy_Standby"}
      </div>
    </div>
  );
};

export default Surprised;