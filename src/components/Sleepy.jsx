import React, { useState, useEffect } from 'react';

const Sleepy = () => {
  const [isSleepy, setIsSleepy] = useState(false);
  const [isBlinking, setIsBlinking] = useState(false);

  // Normal blink (disabled when sleepy)
  useEffect(() => {
    if (isSleepy) return;
    const blinkInterval = setInterval(() => {
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 150);
    }, 4000);
    return () => clearInterval(blinkInterval);
  }, [isSleepy]);

  const triggerSleepy = () => {
    if (isSleepy) return;
    setIsSleepy(true);
    setTimeout(() => setIsSleepy(false), 10000);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#050505] text-white font-sans overflow-hidden">
      
      {/* Robot Head Container - "Breathing" scale effect when sleepy */}
      <div className={`w-80 h-80 bg-gradient-to-br transition-all duration-[2000ms] rounded-[64px] border-[6px] flex flex-col items-center justify-center relative 
        ${isSleepy 
          ? 'from-zinc-900 to-indigo-950 border-indigo-900/40 shadow-[0_0_80px_rgba(79,70,229,0.15)] animate-[pulse_4s_infinite]' 
          : 'from-zinc-800 to-zinc-950 border-zinc-700/50 shadow-[0_0_60px_rgba(0,0,0,0.8)]'
        }`}>
        
        {/* Eyebrows - Drooping down low */}
        <div className="flex justify-between w-60 mb-2 px-4">
          <div className={`w-14 h-2.5 bg-indigo-400 rounded-full transition-all duration-[2000ms] ${
            isSleepy ? 'translate-y-6 rotate-[-5deg] opacity-40' : 'bg-cyan-300 rotate-0 translate-y-0 opacity-60'
          }`}></div>
          <div className={`w-14 h-2.5 bg-indigo-400 rounded-full transition-all duration-[2000ms] ${
            isSleepy ? 'translate-y-6 rotate-[5deg] opacity-40' : 'bg-cyan-300 rotate-0 translate-y-0 opacity-60'
          }`}></div>
        </div>

        {/* Eyes Container */}
        <div className="flex justify-between w-56 mb-6 relative">
          
          {/* Left Eye - Dim purple with heavy eyelid */}
          <div className={`transition-all duration-[2000ms] relative overflow-hidden flex items-end justify-center ${
            isSleepy 
              ? 'w-16 h-16 bg-indigo-900 rounded-[40px] shadow-[0_0_20px_rgba(99,102,241,0.2)]' 
              : isBlinking 
                ? 'w-16 h-1 bg-cyan-400 rounded-[100px] translate-y-6' 
                : 'w-16 h-16 bg-cyan-400 rounded-[40px] translate-y-0 shadow-[0_0_40px_rgba(34,211,238,0.6)]'
          }`}>
             {/* Eyelid overlay */}
             <div className={`absolute top-0 left-0 w-full bg-zinc-950 transition-all duration-[2000ms] ease-in-out ${
               isSleepy ? 'h-3/4' : 'h-0'
             }`}></div>
             {/* Dim glow remaining at bottom */}
             <div className={`w-full h-4 bg-indigo-500/50 blur-sm transition-opacity duration-1000 ${isSleepy ? 'opacity-100' : 'opacity-0'}`}></div>
          </div>

          {/* Right Eye */}
          <div className={`transition-all duration-[2000ms] relative overflow-hidden flex items-end justify-center ${
            isSleepy 
              ? 'w-16 h-16 bg-indigo-900 rounded-[40px] shadow-[0_0_20px_rgba(99,102,241,0.2)]' 
              : isBlinking 
                ? 'w-16 h-1 rounded-[100px] translate-y-6' 
                : 'w-16 h-16 bg-cyan-400 rounded-[40px] translate-y-0 shadow-[0_0_40px_rgba(34,211,238,0.6)]'
          }`}>
             <div className={`absolute top-0 left-0 w-full bg-zinc-950 transition-all duration-[2000ms] ease-in-out ${
               isSleepy ? 'h-3/4' : 'h-0'
             }`}></div>
             <div className={`w-full h-4 bg-indigo-500/50 blur-sm transition-opacity duration-1000 ${isSleepy ? 'opacity-100' : 'opacity-0'}`}></div>
          </div>
        </div>

        {/* MOUTH - Tiny weak line */}
        <div className="relative h-12 flex items-center justify-center">
            <div className={`
              transition-all duration-[2000ms]
              ${isSleepy 
                ? 'w-8 h-1 bg-indigo-500/30 rounded-full translate-y-6 shadow-none' 
                : 'bg-cyan-400 w-12 h-4 rounded-t-[5px] rounded-b-[20px] translate-y-6 opacity-50 shadow-[0_0_30px_rgba(34,211,238,0.5)]'
              }
            `}></div>
        </div>

        {/* Glass Reflection */}
        <div className="absolute top-6 left-8 w-24 h-12 bg-white/5 rounded-full -rotate-12 blur-2xl pointer-events-none"></div>
      </div>

      {/* Control Button */}
      <button 
        onClick={triggerSleepy}
        disabled={isSleepy}
        className={`mt-16 px-14 py-4 rounded-[20px] font-black tracking-[0.3em] transition-all duration-700
          ${isSleepy 
            ? 'bg-zinc-900 text-indigo-500 border border-indigo-900/30 cursor-wait' 
            : 'bg-cyan-500 hover:bg-cyan-400 active:scale-95 text-zinc-950'
          }`}
      >
        {isSleepy ? "ENTERING_HIBERNATION" : "LOW POWER MODE"}
      </button>

      <div className="mt-8 text-zinc-600 text-[10px] font-mono tracking-widest uppercase">
        {isSleepy ? "Zzz... System_Optimizing... Zzz" : "Battery: 98% | Status: Active"}
      </div>
    </div>
  );
};

export default Sleepy;